<?php
const ACTIVE="('Pending','Confirmed','Checked-In')";
function out($d,$c=200){throw new \Illuminate\Http\Exceptions\HttpResponseException(response()->json($d,$c));}
function q($sql,$p=[]){return \App\Models\ResortData::query($sql,$p);}
function notify($uid,$title,$message,$type='booking',$rid=null){q("INSERT INTO notifications(user_id,title,message,notification_type,reservation_id) VALUES(?,?,?,?,?)",[$uid,$title,$message,$type,$rid]);}
function audit($action,$details){$u=$_SESSION['u']??null;if($u)q("INSERT INTO admin_activity(user_id,action,details) VALUES(?,?,?)",[$u['user_id'],$action,clean($details,500)]);}
function auditSystem($action,$details){q("INSERT INTO admin_activity(user_id,action,details) VALUES(NULL,?,?)",[$action,clean($details,500)]);}
function notifyBookingStaff($title,$message,$reservationId){$staff=q("SELECT user_id FROM users WHERE user_role IN ('Admin','Staff') AND is_active=1")->fetchAll(PDO::FETCH_COLUMN);foreach($staff as $uid)notify((int)$uid,$title,$message,'booking',$reservationId);}
function expireDownpaymentBookings($now){
 $expired=q("SELECT r.reservation_id,r.guest_id FROM reservations r WHERE r.status='Pending' AND r.payment_status='Unpaid' AND r.downpayment_deadline_at IS NOT NULL AND r.downpayment_deadline_at<=? AND NOT EXISTS(SELECT 1 FROM payments p WHERE p.reservation_id=r.reservation_id AND p.payment_kind='Downpayment' AND p.status IN ('Pending','Approved'))",[$now])->fetchAll();
 foreach($expired as $booking){
  $changed=q("UPDATE reservations SET status='Cancelled' WHERE reservation_id=? AND status='Pending' AND payment_status='Unpaid' AND downpayment_deadline_at<=?",[$booking['reservation_id'],$now]);
  if(!$changed->rowCount())continue;
  $details='Booking #'.$booking['reservation_id'].' · downpayment deadline expired';
  auditSystem('Booking cancelled automatically',$details);
  notify((int)$booking['guest_id'],'Booking cancelled','Booking #'.$booking['reservation_id'].' was cancelled because its downpayment deadline passed.','booking',(int)$booking['reservation_id']);
 }
}
function userPhotoColumn(){static $col=null;if($col!==null)return $col;$cols=q("SHOW COLUMNS FROM users")->fetchAll();$names=array_column($cols,'Field');if(in_array('profile_photo',$names,true))return $col='profile_photo';if(in_array('photo',$names,true))return $col='photo';out(['error'=>'Profile photo column is missing. Run profile_update.sql.'],500);}
function need(...$r){$u=$_SESSION['u']??null;if(!$u||($r&&!in_array($u['user_role'],$r)))out(['error'=>'Not allowed'],403);if($u['user_role']=='Guest'&&!q("SELECT is_active FROM users WHERE user_id=?",[$u['user_id']])->fetchColumn()){session_destroy();out(['error'=>'This account is inactive. Contact the resort administrator.'],403);}return $u;}
function clean($s,$n=100){return mb_substr(trim(strip_tags((string)$s)),0,$n);}
function checkoutOverdue($date){static $checkoutTime=null;if($checkoutTime===null){$checkoutTime=q("SELECT setting_value FROM resort_settings WHERE setting_key='check_out_time'")->fetchColumn();if(!$checkoutTime)$checkoutTime='12:00';}$zone=new DateTimeZone('Asia/Manila');try{$deadline=new DateTimeImmutable($date.' '.$checkoutTime,$zone);return new DateTimeImmutable('now',$zone)>$deadline;}catch(Throwable $e){return false;}}
function smtpReply($sock){$r='';while(($line=fgets($sock,515))!==false){$r.=$line;if(strlen($line)<4||$line[3]===' ')break;}return $r;}
function smtpCommand($sock,$command,$expected){if($command!==null)fwrite($sock,$command."\r\n");$reply=smtpReply($sock);if(!preg_match('/^(\d{3})/',$reply,$m)||!in_array((int)$m[1],(array)$expected,true))throw new RuntimeException('SMTP rejected command: '.trim($reply));return $reply;}
function sendEmail($to,$subject,$html){global $MAIL;$host=trim($MAIL['host']??'');$from=trim($MAIL['from_email']??'');$username=trim($MAIL['username']??'');$password=trim($MAIL['password']??'');if(!$host||!$from||!$username||!$password){error_log('MNB mail is not configured: SMTP host, username, password, and sender are required.');return false;}$port=(int)($MAIL['port']??587);$enc=strtolower($MAIL['encryption']??'tls');$target=($enc==='ssl'?'ssl://':'').$host;$errno=0;$err='';$sock=@stream_socket_client($target.':'.$port,$errno,$err,12,STREAM_CLIENT_CONNECT);if(!$sock){error_log('MNB mail SMTP connection failed: '.$err.' ('.$errno.').');return false;}stream_set_timeout($sock,12);try{smtpCommand($sock,null,220);smtpCommand($sock,'EHLO mnb-resort.local',250);if($enc==='tls'){smtpCommand($sock,'STARTTLS',220);if(!stream_socket_enable_crypto($sock,true,STREAM_CRYPTO_METHOD_TLS_CLIENT))throw new RuntimeException('SMTP TLS negotiation failed');smtpCommand($sock,'EHLO mnb-resort.local',250);}if(!empty($MAIL['username'])){smtpCommand($sock,'AUTH LOGIN',334);smtpCommand($sock,base64_encode($MAIL['username']),334);smtpCommand($sock,base64_encode($MAIL['password']??''),235);}smtpCommand($sock,'MAIL FROM:<'.$from.'>',250);smtpCommand($sock,'RCPT TO:<'.$to.'>',[250,251]);smtpCommand($sock,'DATA',354);$fromName='=?UTF-8?B?'.base64_encode($MAIL['from_name']??'MNB Resort').'?=';$headers=['From: '.$fromName.' <'.$from.'>','To: <'.$to.'>','Subject: =?UTF-8?B?'.base64_encode($subject).'?=','MIME-Version: 1.0','Content-Type: text/html; charset=UTF-8','Content-Transfer-Encoding: 8bit'];$body=implode("\r\n",$headers)."\r\n\r\n".preg_replace('/\r?\n/','\r\n',$html);$body=str_replace("\r\n.","\r\n..",$body);fwrite($sock,$body."\r\n.\r\n");smtpCommand($sock,null,250);smtpCommand($sock,'QUIT',221);fclose($sock);return true;}catch(Throwable $e){fclose($sock);error_log('MNB mail delivery failed: '.$e->getMessage());return false;}}
function checkoutThankYouEmail($booking){
 $name=htmlspecialchars((string)($booking['full_name']??'Guest'),ENT_QUOTES,'UTF-8');
 $room=htmlspecialchars((string)($booking['room_name']??'MNB Resort'),ENT_QUOTES,'UTF-8');
 $bookingId=(int)($booking['reservation_id']??0);
 $checkoutDate='';
 try{$checkoutDate=(new DateTimeImmutable((string)($booking['check_out_date']??''),new DateTimeZone('Asia/Manila')))->format('F j, Y');}catch(Throwable $e){$checkoutDate=htmlspecialchars((string)($booking['check_out_date']??''),ENT_QUOTES,'UTF-8');}
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>@keyframes mnbFloat{0%,100%{transform:translateY(0) rotate(0deg);opacity:.78}50%{transform:translateY(-9px) rotate(12deg);opacity:1}}@keyframes mnbPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.2)}50%{box-shadow:0 0 0 12px rgba(255,255,255,0)}}.mnb-spark{display:inline-block;animation:mnbFloat 2.4s ease-in-out infinite}.mnb-spark:nth-child(2){animation-delay:.35s}.mnb-spark:nth-child(3){animation-delay:.7s}.mnb-seal{animation:mnbPulse 2.6s ease-out infinite}@media(max-width:600px){.mnb-card{width:100%!important}.mnb-pad{padding:26px 20px!important}}</style></head><body style="margin:0;padding:0;background:#edf4f1;font-family:Arial,Helvetica,sans-serif;color:#233a3a"><div style="display:none;max-height:0;overflow:hidden;opacity:0">Thank you for staying with MNB Resort. We hope your time by the sea was special.</div><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#edf4f1;padding:34px 12px"><tr><td align="center"><table class="mnb-card" role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 12px 38px rgba(31,78,73,.12)"><tr><td align="center" style="padding:14px 24px;background:#174c4b;color:#fff;font-size:13px;letter-spacing:3px;font-weight:bold">MNB RESORT</td></tr><tr><td class="mnb-pad" align="center" style="padding:42px 48px 34px;background-color:#19716c;background-image:linear-gradient(135deg,#174c4b,#2d9a8e);color:#fff"><div style="font-size:25px;line-height:1.8"><span class="mnb-spark">✦</span>&nbsp;&nbsp;<span class="mnb-spark">✧</span>&nbsp;&nbsp;<span class="mnb-spark">✦</span></div><div class="mnb-seal" style="display:inline-block;margin:8px 0 18px;padding:13px 18px;border:1px solid rgba(255,255,255,.48);border-radius:999px;font-size:12px;letter-spacing:2px">STAY COMPLETE&nbsp; · &nbsp;MEMORY MADE</div><h1 style="margin:0;color:#fff;font-family:Georgia,serif;font-size:34px;line-height:1.2;font-weight:normal">Thank you, '.$name.'!</h1><p style="margin:14px auto 0;max-width:420px;color:#e4f5ed;font-size:16px;line-height:1.7">We loved having you by the sea. We hope you are taking home lovely memories from your stay.</p></td></tr><tr><td class="mnb-pad" style="padding:32px 48px 18px"><p style="margin:0 0 18px;color:#526865;font-size:15px;line-height:1.7">Your checkout is complete. Here are the details of your visit:</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f8f5;border:1px solid #dcebe4;border-radius:16px"><tr><td style="padding:18px 20px;color:#71827d;font-size:12px;letter-spacing:1px">YOUR STAY</td><td align="right" style="padding:18px 20px;color:#71827d;font-size:12px">BOOKING #'.$bookingId.'</td></tr><tr><td colspan="2" style="padding:0 20px 18px;color:#214b46;font-size:18px;font-weight:bold">'.$room.'</td></tr><tr><td colspan="2" style="padding:0 20px 18px;color:#526865;font-size:14px">Checked out '.$checkoutDate.'</td></tr></table><p style="margin:26px 0 8px;color:#526865;font-size:15px;line-height:1.7">Thank you for choosing MNB Resort for your getaway. We would be delighted to welcome you back for another relaxing escape.</p></td></tr><tr><td align="center" style="padding:20px 32px 30px"><div style="width:46px;height:2px;background:#74b8a4;margin:0 auto 18px"></div><p style="margin:0;color:#214b46;font-family:Georgia,serif;font-size:20px">Until the next tide,</p><p style="margin:7px 0 0;color:#71827d;font-size:13px">The MNB Resort Team · Papaya, Nasugbu, Batangas</p></td></tr><tr><td align="center" style="padding:14px 20px;background:#f7faf8;color:#91a09b;font-size:11px">This is an automatic message confirming your completed checkout.</td></tr></table></td></tr></table></body></html>';
}
function issueOtp($email,$purpose,$userId=null,$name=null,$phone=null,$passwordHash=null,$firstName=null,$surname=null,$username=null){global $pdo;$recent=(int)q("SELECT COUNT(*) FROM email_otps WHERE email=? AND purpose=? AND created_at>=DATE_SUB(NOW(),INTERVAL 15 MINUTE)",[$email,$purpose])->fetchColumn();if($recent>=4)return 'Too many code requests. Please wait 15 minutes before trying again.';$expiresMinutes=$purpose==='register'?3:10;$code=(string)random_int(100000,999999);q("INSERT INTO email_otps(user_id,email,purpose,code_hash,full_name,first_name,surname,username,phone,password_hash,expires_at) VALUES(?,?,?,?,?,?,?,?,?,?,DATE_ADD(NOW(),INTERVAL ".$expiresMinutes." MINUTE))",[$userId,$email,$purpose,password_hash($code,PASSWORD_DEFAULT),$name,$firstName,$surname,$username,$phone,$passwordHash]);$otpId=$pdo->lastInsertId();$purposeText=['register'=>'verify your email and finish creating your account','reset'=>'reset your password','password_change'=>'confirm your password change'][$purpose]??'verify your request';$html='<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:28px;color:#20243a"><h2>MNB Resort</h2><p>Use this one-time code to '.$purposeText.':</p><div style="font-size:32px;font-weight:bold;letter-spacing:8px;padding:18px;background:#f1f2f8;border-radius:12px;text-align:center">'.$code.'</div><p>This code expires in '.$expiresMinutes.' minutes. If you did not request it, ignore this email.</p></div>';if(!sendEmail($email,'Your MNB Resort verification code',$html)){q("DELETE FROM email_otps WHERE otp_id=?",[$otpId]);return 'Email delivery failed. Configure MNB_SMTP_USER, MNB_SMTP_PASS, and MNB_MAIL_FROM in the server .env file, then check storage/logs/laravel.log.';}return null;}
function validateOtp($email,$purpose,$code){$row=q("SELECT * FROM email_otps WHERE email=? AND purpose=? ORDER BY otp_id DESC LIMIT 1",[$email,$purpose])->fetch();if(!$row||strtotime($row['expires_at'])<time())return ['error'=>'That code is invalid or expired. Request a new code.'];if((int)$row['attempts']>=5)return ['error'=>'Too many incorrect attempts. Request a new code.'];if(!password_verify((string)$code,$row['code_hash'])){q("UPDATE email_otps SET attempts=attempts+1 WHERE otp_id=?",[$row['otp_id']]);return ['error'=>'That code is incorrect.'];}return ['row'=>$row];}
function dt($s){$d=DateTime::createFromFormat('Y-m-d',(string)$s);return $d&&$d->format('Y-m-d')===$s;}
function free($room,$ci,$co,$ex=0){return q("SELECT COUNT(*) FROM reservations WHERE room_id=? AND reservation_id<>? AND status IN ".ACTIVE." AND check_in_date<? AND check_out_date>?",[$room,$ex,$co,$ci])->fetchColumn()==0;}
function savePhoto($id,$d){
 if(is_string($d))$d=$d===''?[]:[$d];
 if(!is_array($d)||count($d)>6)return'Choose up to 6 room photos.';
 if(!$d){q("UPDATE accommodations SET photo=NULL WHERE room_id=?",[$id]);return null;}
 $photos=[];$total=0;
 foreach($d as $image){
  if(!is_string($image)||!preg_match('#^data:image/(jpeg|png|webp);base64,(.+)$#s',$image,$m))return'Choose valid JPEG, PNG, or WebP room photos.';
  $b=base64_decode($m[2],true);if($b===false)return'One of the room photos has invalid image data.';
  $total+=strlen($b);if($total>4*1024*1024)return'The combined room photos must be under 4 MB.';
  $info=@getimagesizefromstring($b);if(!$info||!in_array($info['mime'],['image/jpeg','image/png','image/webp'],true)||$info['mime']!=='image/'.$m[1])return'One of the selected files is not a valid supported image.';
  $photos[]=$image;
 }
 $stored=json_encode($photos,JSON_UNESCAPED_SLASHES);if($stored===false)return'Could not prepare the room photos.';
 q("UPDATE accommodations SET photo=? WHERE room_id=?",[$stored,$id]);return null;
}
function saveGcashQrImage($data){
 if(!is_string($data)||!preg_match('#^data:image/(jpeg|png|webp);base64,(.+)$#s',$data,$m))out(['error'=>'Choose a JPEG, PNG, or WebP GCash QR image.'],422);
 $bytes=base64_decode($m[2],true);if($bytes===false||strlen($bytes)>3*1024*1024)out(['error'=>'The GCash QR image must be under 3 MB.'],422);
 $image=@getimagesizefromstring($bytes);$mime='image/'.$m[1];if(!$image||($image['mime']??'')!==$mime)out(['error'=>'The GCash QR image is not a valid JPEG, PNG, or WebP image.'],422);
 $directory=public_path('uploads/gcash-qr');if(!is_dir($directory)&&!@mkdir($directory,0775,true)&&!is_dir($directory)){error_log('MNB could not create the GCash QR upload directory.');out(['error'=>'Could not prepare QR image storage.'],500);}
 $extension=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'][$mime];$filename=bin2hex(random_bytes(16)).'.'.$extension;
 if(@file_put_contents($directory.DIRECTORY_SEPARATOR.$filename,$bytes,LOCK_EX)!==strlen($bytes)){error_log('MNB could not write the GCash QR image.');out(['error'=>'Could not save the GCash QR image.'],500);}
 return'/uploads/gcash-qr/'.$filename;
}
function deleteGcashQrImage($url){
 if(!is_string($url)||!preg_match('#^/uploads/gcash-qr/([a-f0-9]{32}\.(?:jpg|png|webp))$#',$url,$m))return;
 $path=public_path('uploads/gcash-qr/'.$m[1]);if(is_file($path)&&!@unlink($path))error_log('MNB could not remove a replaced GCash QR image: '.$m[1]);
}
function loginAs($id){$u=q("SELECT user_id,full_name,user_role FROM users WHERE user_id=?",[$id])->fetch();session_regenerate_id(true);$_SESSION['u']=$u;out(['user'=>$u]);}
function housekeepingNotify($uid,$title,$message,$roomId=null,$taskId=null){
 q("INSERT INTO notifications(user_id,title,message,notification_type,reservation_id,room_id,housekeeping_task_id) VALUES(?,?,?,?,NULL,?,?)",[$uid,$title,$message,'housekeeping',$roomId,$taskId]);
}
function housekeepingLog($action,$description,$roomId=null,$taskId=null){
 $u=$_SESSION['u']??null;
 q("INSERT INTO housekeeping_activity_logs(user_id,housekeeping_task_id,room_id,action,description) VALUES(?,?,?,?,?)",[$u['user_id']??null,$taskId,$roomId,$action,clean($description,500)]);
}
function housekeepingCreateTask($roomId,$reservationId=null,$category='Post-Checkout Cleaning',$description='Clean the room after guest checkout.',$priority='Normal',$assignedStaffId=null,$expected=null){
 $existing=q("SELECT id FROM housekeeping_tasks WHERE room_id=? AND status NOT IN ('Approved','Rejected','Cancelled') ORDER BY id DESC LIMIT 1",[$roomId])->fetchColumn();
 if($existing)return (int)$existing;
 $u=$_SESSION['u']??null;
 $code='HK-'.strtoupper(bin2hex(random_bytes(4)));
 q("INSERT INTO housekeeping_tasks(task_code,room_id,assigned_staff_id,created_by,reservation_id,task_category,description,priority,status,assigned_at,expected_completion_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",[
  $code,$roomId,$assignedStaffId,$u['user_id']??null,$reservationId,$category,$description,$priority,$assignedStaffId?'Assigned':'Pending',$assignedStaffId?date('Y-m-d H:i:s'):null,$expected
 ]);
 $taskId=(int)(\App\Models\ResortData::connection()->lastInsertId());
 q("UPDATE accommodations SET operational_status='Dirty',is_available=0 WHERE room_id=?",[$roomId]);
 housekeepingLog('Task created','Automatic housekeeping task '.$code.' was created for checkout.',$roomId,$taskId);
 if($assignedStaffId)housekeepingNotify($assignedStaffId,'Housekeeping task assigned','A '.$category.' task was assigned to you.',$roomId,$taskId);
 return $taskId;
}
