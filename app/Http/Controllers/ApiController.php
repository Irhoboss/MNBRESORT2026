<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ResortData;
use PDO;
use PDOException;

final class ApiController
{
    public function __invoke(Request $request)
    {
        require_once app_path('Support/api_helpers.php');

        global $pdo, $MAIL;
        $pdo = null;
        $MAIL = config('mnb.mail');
        if (session_status() !== PHP_SESSION_ACTIVE) {
            session_set_cookie_params(['httponly' => true, 'secure' => $request->isSecure(), 'samesite' => 'Lax']);
            session_start();
        }
        date_default_timezone_set('Asia/Manila');
        $in = $request->json()->all();
        if (!is_array($in) || !$in) {
            $in = $request->all();
        }
        if (!is_array($in) || !$in) {
            $rawInput = json_decode($request->getContent(), true);
            if (!is_array($rawInput) || !$rawInput) {
                $rawInput = json_decode(file_get_contents('php://input'), true);
            }
            $in = is_array($rawInput) ? $rawInput : [];
        }
        $a = $request->query('a', '');
try{
 $pdo = ResortData::connection();
 expireDownpaymentBookings((new \DateTimeImmutable('now',new \DateTimeZone('Asia/Manila')))->format('Y-m-d H:i:s'));
 switch($a){
case 'register':
 $username=strtolower(clean($in['username']??'',32));$first=clean($in['first_name']??'',50);$surname=clean($in['surname']??'',50);$n=trim($first.' '.$surname);$e=strtolower(clean($in['email']??''));$ph=clean($in['phone']??'',20);$pw=(string)($in['password']??'');
 if(empty($in['guardian_confirmed']))out(['error'=>'Age and policy acknowledgement is required'],422);
 if(!preg_match('/^[a-z0-9._-]{3,32}$/',$username))out(['error'=>'Username must be 3-32 characters using letters, numbers, dots, underscores, or hyphens'],422);
 if(!$first||!$surname||mb_strlen($n)>100||!filter_var($e,FILTER_VALIDATE_EMAIL)||strlen($pw)<6)out(['error'=>'Enter your first name, surname, email, and a password of at least 6 characters'],422);
 if(q("SELECT 1 FROM users WHERE email=?",[$e])->fetch())out(['error'=>'Email already registered'],422);
 if(q("SELECT 1 FROM users WHERE username=?",[$username])->fetch())out(['error'=>'Username already in use'],422);
 $error=issueOtp($e,'register',null,$n,$ph,password_hash($pw,PASSWORD_DEFAULT),$first,$surname,$username);if($error)out(['error'=>$error],503);out(['otp_sent'=>1,'email'=>$e]);
case 'verifyregister':
 $e=strtolower(clean($in['email']??''));$check=validateOtp($e,'register',$in['code']??'');if(isset($check['error']))out(['error'=>$check['error']],422);$o=$check['row'];if(!$o['full_name']||!$o['first_name']||!$o['surname']||!$o['username']||!$o['password_hash'])out(['error'=>'Registration request expired. Start again.'],422);if(q("SELECT 1 FROM users WHERE email=?",[$e])->fetch())out(['error'=>'Email already registered'],422);if(q("SELECT 1 FROM users WHERE username=?",[$o['username']])->fetch())out(['error'=>'Username is already in use. Start again with another username.'],422);$pdo->beginTransaction();q("INSERT INTO users(username,first_name,surname,full_name,email,phone,password_hash) VALUES(?,?,?,?,?,?,?)",[$o['username'],$o['first_name'],$o['surname'],$o['full_name'],$e,$o['phone'],$o['password_hash']]);$id=$pdo->lastInsertId();q("DELETE FROM email_otps WHERE email=? AND purpose='register'",[$e]);$pdo->commit();$safe=htmlspecialchars($o['full_name'],ENT_QUOTES,'UTF-8');sendEmail($e,'Welcome to MNB Resort','<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:28px;color:#20243a"><h2>Welcome to MNB Resort, '.$safe.'!</h2><p>Your account was created successfully. You can now log in to manage bookings, payments, and messages.</p><p>Thank you for choosing MNB Resort.</p></div>');loginAs($id);
case 'resetotp':
 $e=strtolower(clean($in['email']??''));if(filter_var($e,FILTER_VALIDATE_EMAIL)){$user=q("SELECT user_id FROM users WHERE email=?",[$e])->fetch();if($user){$error=issueOtp($e,'reset',$user['user_id']);if($error)out(['error'=>$error],503);}}out(['otp_sent'=>1]);
case 'resetpassword':
 $e=strtolower(clean($in['email']??''));$pw=(string)($in['password']??'');if(strlen($pw)<6)out(['error'=>'New password must be at least 6 characters'],422);$check=validateOtp($e,'reset',$in['code']??'');if(isset($check['error']))out(['error'=>$check['error']],422);$o=$check['row'];$pdo->beginTransaction();q("UPDATE users SET password_hash=? WHERE user_id=?",[password_hash($pw,PASSWORD_DEFAULT),$o['user_id']]);q("DELETE FROM email_otps WHERE email=? AND purpose='reset'",[$e]);$pdo->commit();out(['ok'=>1]);
case 'login':
 $u=q("SELECT * FROM users WHERE email=?",[strtolower(clean($in['email']??''))])->fetch();
 error_log('MNB login debug email=['.strtolower(clean($in['email']??'')).'] found='.(($u?'yes':'no')).' password='.(($u&&password_verify((string)($in['password']??''),$u['password_hash']))?'yes':'no').' active='.(($u['is_active']??'x')));
 if(!$u||!password_verify((string)($in['password']??''),$u['password_hash']))out(['error'=>'Wrong email or password'],401);if(empty($u['is_active']))out(['error'=>'This account is inactive. Contact the resort administrator.'],403);
 loginAs($u['user_id']);
case 'logout': session_destroy(); out(['ok'=>1]);
case 'me':
 $u=$_SESSION['u']??null;if(!$u)out(['user'=>null]);
 if($u['user_role']=='Guest'&&!q("SELECT is_active FROM users WHERE user_id=?",[$u['user_id']])->fetchColumn()){session_destroy();out(['user'=>null]);}
 if($u['user_role']=='Guest')$n=q("SELECT COUNT(*) FROM messages WHERE thread_id=? AND sender_id<>? AND is_read=0 AND is_archived=0",[$u['user_id'],$u['user_id']])->fetchColumn();
 elseif($u['user_role']==='Admin')$n=q("SELECT COUNT(*) FROM messages WHERE sender_id=thread_id AND is_read=0 AND is_archived=0")->fetchColumn();
 else $n=q("SELECT COUNT(*) FROM messages WHERE is_read=0 AND is_archived=0 AND ((sender_id=thread_id AND thread_id<>?) OR (thread_id=? AND recipient_role=? AND sender_id<>?))",[$u['user_id'],$u['user_id'],$u['user_role'],$u['user_id']])->fetchColumn();
 $nn=(int)q("SELECT COUNT(*) FROM notifications WHERE user_id=? AND is_read=0",[$u['user_id']])->fetchColumn();out(['user'=>$u,'unread'=>(int)$n,'notif_unread'=>$nn]);
case 'avail':
 $ci=$_GET['ci']??'';$co=$_GET['co']??'';if(!dt($ci)||!dt($co)||$co<=$ci)out(['error'=>'Invalid dates'],422);
 $rs=q("SELECT * FROM accommodations WHERE is_available=1 AND is_archived=0 AND operational_status='Available' ORDER BY rate_per_night")->fetchAll();
 foreach($rs as &$r){$r['free']=free($r['room_id'],$ci,$co);$r['is_favorite']=($_SESSION['u']['user_role']??'')=='Guest'?(int)q("SELECT COUNT(*) FROM favorites WHERE user_id=? AND room_id=?",[$_SESSION['u']['user_id'],$r['room_id']])->fetchColumn():0;}
 out($rs);
case 'rooms': need('Staff','Admin');$arch=(int)($_GET['arch']??0);out(q("SELECT * FROM accommodations WHERE is_archived=? ORDER BY room_id",[$arch])->fetchAll());
case 'saveroom':
 need('Staff','Admin');$id=(int)($in['id']??0);
  $v=[clean($in['name']??'',50),clean($in['category']??'',50),clean($in['description']??'',500),clean($in['amenities']??'',500),max(1,(int)($in['capacity']??1)),max(0,(float)($in['rate']??0)),empty($in['open'])?0:1];$isEdit=$id>0;
 if(!$v[0])out(['error'=>'Room name required'],422);
  if($id&&!q("SELECT 1 FROM accommodations WHERE room_id=?",[$id])->fetch())out(['error'=>'Accommodation not found. Refresh the inventory and try again.'],404);
  $pdo->beginTransaction();
  if($id)q("UPDATE accommodations SET room_name=?,category=?,description=?,amenities=?,capacity=?,rate_per_night=?,is_available=? WHERE room_id=?",[...$v,$id]);
  else{q("INSERT INTO accommodations(room_name,category,description,amenities,capacity,rate_per_night,is_available) VALUES(?,?,?,?,?,?,?)",$v);$id=(int)$pdo->lastInsertId();}
  if(array_key_exists('photos',$in)||!empty($in['photo'])){$photoError=savePhoto($id,$in['photos']??$in['photo']);if($photoError){$pdo->rollBack();out(['error'=>$photoError],422);}}
  audit($isEdit?'Room updated':'Room added',"Room #$id");$pdo->commit();out(['ok'=>1,'room_id'=>$id]);
case 'archiveroom':
 need('Staff','Admin');$id=(int)($in['id']??0);$arch=empty($in['arch'])?0:1;if(!q("SELECT 1 FROM accommodations WHERE room_id=?",[$id])->fetch())out(['error'=>'Room not found'],404);q("UPDATE accommodations SET is_archived=? WHERE room_id=?",[$arch,$id]);audit($arch?'Room archived':'Room restored',"Room #$id");out(['ok'=>1]);
case 'delroom':
  need('Staff','Admin');$id=(int)($in['id']??0);if(!$id||!q("SELECT 1 FROM accommodations WHERE room_id=?",[$id])->fetch())out(['error'=>'Accommodation not found. Refresh the inventory and try again.'],404);
  $room=q("SELECT is_archived FROM accommodations WHERE room_id=?",[$id])->fetch();
  if((int)$room['is_archived']===0){q("UPDATE accommodations SET is_archived=1 WHERE room_id=?",[$id]);audit('Room archived',"Room #$id");out(['ok'=>1,'archived'=>1,'deleted'=>0]);}
  q("UPDATE accommodations SET is_archived=2 WHERE room_id=?",[$id]);audit('Room removed from archive',"Room #$id");out(['ok'=>1,'archived'=>0,'deleted'=>1]);
case 'reserve':
 $u=need('Guest');$room=(int)($in['room']??0);$ci=$in['ci']??'';$co=$in['co']??'';$g=(int)($in['guests']??0);
 if(empty($in['policy_accepted']))out(['error'=>'Please accept the booking and downpayment policy before continuing.'],422);
 if(!dt($ci)||!dt($co))out(['error'=>'Choose valid check-in and check-out dates.'],422);
 if($ci<date('Y-m-d'))out(['error'=>'Choose a check-in date that is today or later.'],422);
 if($co<=$ci)out(['error'=>'Choose a check-out date after check-in.'],422);
 $settings=[];foreach(q("SELECT setting_key,setting_value FROM resort_settings WHERE setting_key IN ('downpayment_percent','downpayment_deadline_hours','gcash_account_name','gcash_account_number','gcash_qr_url')")->fetchAll() as $setting)$settings[$setting['setting_key']]=$setting['setting_value'];
 if(empty($settings['gcash_account_number'])&&empty($settings['gcash_qr_url']))out(['error'=>'The resort has not configured a GCash account number or QR code yet. Please contact the resort before booking.'],503);
 $downpaymentPercent=max(1,min(100,(float)($settings['downpayment_percent']??20)));
 $deadlineHours=max(1,min(168,(int)($settings['downpayment_deadline_hours']??24)));
 $deadline=(new \DateTimeImmutable('now',new \DateTimeZone('Asia/Manila')))->modify('+'.$deadlineHours.' hours')->format('Y-m-d H:i:s');
 $pdo->beginTransaction();
 $r=q("SELECT * FROM accommodations WHERE room_id=? AND is_available=1 AND is_archived=0 AND operational_status='Available' FOR UPDATE",[$room])->fetch();
 if(!$r||$g<1||$g>$r['capacity']){$pdo->rollBack();out(['error'=>'Room not available for that many guests'],422);}
 if(!free($room,$ci,$co)){$pdo->rollBack();out(['error'=>'Sorry, that room was just booked for those dates'],409);}
 $total=(float)((new \DateTimeImmutable($co))->diff(new \DateTimeImmutable($ci))->days)* (float)$r['rate_per_night'];$downpayment=round($total*$downpaymentPercent/100,2);
 q("INSERT INTO reservations(guest_id,room_id,check_in_date,check_out_date,guest_count,downpayment_deadline_at,downpayment_amount,downpayment_percent,policy_accepted_at,downpayment_policy_version) VALUES(?,?,?,?,?,?,?,?,NOW(),'downpayment-v1')",[$u['user_id'],$room,$ci,$co,$g,$deadline,$downpayment,$downpaymentPercent]);$rid=(int)$pdo->lastInsertId();$pdo->commit();audit('Booking requested',"Booking #$rid · Guest #{$u['user_id']} · policy accepted · downpayment due $deadline");notify($u['user_id'],'Downpayment required',"Submit the ".number_format($downpaymentPercent,2)."% downpayment for booking #$rid by $deadline to keep your booking.",'booking',$rid);out(['ok'=>1,'reservation_id'=>$rid,'total'=>$total,'downpayment'=>$downpayment,'downpayment_percent'=>$downpaymentPercent,'deadline_at'=>$deadline,'deadline_hours'=>$deadlineHours,'gcash_account_name'=>$settings['gcash_account_name']??'','gcash_account_number'=>$settings['gcash_account_number']??'','gcash_qr_url'=>$settings['gcash_qr_url']??'']);
case 'mine':
 $u=need('Guest');out(q("SELECT r.*,a.room_name,a.rate_per_night,DATEDIFF(check_out_date,check_in_date) nights,(SELECT COALESCE(SUM(CASE WHEN p.transaction_type='Payment' THEN p.amount ELSE -p.amount END),0) FROM payments p WHERE p.reservation_id=r.reservation_id AND p.status='Approved') amount_paid,(SELECT p.status FROM payments p WHERE p.reservation_id=r.reservation_id AND p.payment_kind='Downpayment' ORDER BY p.payment_id DESC LIMIT 1) downpayment_proof_status FROM reservations r JOIN accommodations a ON a.room_id=r.room_id WHERE guest_id=? ORDER BY check_in_date DESC",[$u['user_id']])->fetchAll());
case 'cancel':
 $u=need('Guest');$rid=(int)$in['id'];$changed=q("UPDATE reservations SET status='Cancelled' WHERE reservation_id=? AND guest_id=? AND status IN ('Pending','Confirmed') AND payment_status='Unpaid' AND NOT EXISTS(SELECT 1 FROM payments WHERE payments.reservation_id=reservations.reservation_id AND payments.payment_kind='Downpayment' AND payments.status IN ('Pending','Approved'))",[$rid,$u['user_id']]);if(!$changed->rowCount())out(['error'=>'This booking can no longer be cancelled online. Please contact the resort.'],422);audit('Booking cancelled',"Booking #$rid · Guest #{$u['user_id']}");notify($u['user_id'],'Booking cancelled',"Booking #$rid was cancelled.",'booking',$rid);out(['ok'=>1]);
case 'list':
 need('Staff','Admin');$w=['1'];$p=[];
 if(!empty($_GET['st'])){$w[]='r.status=?';$p[]=$_GET['st'];}
 if(($_GET['payment']??'')==='paid')$w[]="r.payment_status='Paid'";
 elseif(($_GET['payment']??'')==='unpaid')$w[]="r.payment_status IN ('Unpaid','Partial')";
 if(!empty($_GET['act']))$w[]="r.status IN ".ACTIVE;
 if(!empty($_GET['s'])){$w[]='(u.full_name LIKE ? OR a.room_name LIKE ? OR r.reservation_id=?)';$l='%'.$_GET['s'].'%';array_push($p,$l,$l,(int)$_GET['s']);}
 if(!empty($_GET['from'])&&!empty($_GET['to'])){$w[]='r.check_in_date<=? AND r.check_out_date>?';array_push($p,$_GET['to'],$_GET['from']);}
 $rows=q("SELECT r.*,u.full_name,u.phone,a.room_name,a.rate_per_night,DATEDIFF(r.check_out_date,r.check_in_date) nights,(SELECT COALESCE(SUM(CASE WHEN p.transaction_type='Payment' THEN p.amount ELSE -p.amount END),0) FROM payments p WHERE p.reservation_id=r.reservation_id AND p.status='Approved') amount_paid FROM reservations r JOIN users u ON u.user_id=r.guest_id JOIN accommodations a ON a.room_id=r.room_id WHERE ".implode(' AND ',$w)." ORDER BY r.created_at DESC LIMIT 300",$p)->fetchAll();foreach($rows as &$row)$row['checkout_overdue']=$row['status']==='Checked-In'&&checkoutOverdue($row['check_out_date']);unset($row);out($rows);
case 'setstatus':
 need('Staff','Admin');$id=(int)$in['id'];$st=$in['st']??'';
 $ok=['Confirmed'=>['Pending'],'Cancelled'=>['Pending','Confirmed'],'Checked-In'=>['Confirmed'],'Completed'=>['Checked-In']];
 $r=q("SELECT status,guest_id,payment_status,qr_code_hash,room_id,downpayment_deadline_at FROM reservations WHERE reservation_id=?",[$id])->fetch();
 if(!$r||!isset($ok[$st])||!in_array($r['status'],$ok[$st]))out(['error'=>'Action not allowed for current status'],422);
 if($st==='Confirmed'&&$r['downpayment_deadline_at']&&!q("SELECT 1 FROM payments WHERE reservation_id=? AND payment_kind='Downpayment' AND status='Approved' LIMIT 1",[$id])->fetch())out(['error'=>'Approve the downpayment proof before confirming this booking.'],422);
 if($st=='Completed')$pdo->beginTransaction();
 if($st=='Confirmed')q("UPDATE reservations SET status=?,qr_code_hash=COALESCE(qr_code_hash,?) WHERE reservation_id=?",[$st,bin2hex(random_bytes(32)),$id]);
 elseif($st=='Checked-In')q("UPDATE reservations SET status=?,qr_code_hash=COALESCE(qr_code_hash,?),check_in_at=COALESCE(check_in_at,?) WHERE reservation_id=?",[$st,bin2hex(random_bytes(32)),date('Y-m-d H:i:s'),$id]);
 else q("UPDATE reservations SET status=?,qr_code_hash=NULL WHERE reservation_id=?",[$st,$id]);
 if($st=='Checked-In')q("UPDATE accommodations SET operational_status='Occupied',is_available=0 WHERE room_id=?",[$r['room_id']]);
 if($st=='Completed')housekeepingCreateTask((int)$r['room_id'],$id);
 audit('Booking '.$st,"Booking #$id");notify($r['guest_id'],'Booking '.$st,"Your booking #$id is now $st.",'booking',$id);
 if($st=='Completed')$pdo->commit();
 out(['ok'=>1]);
case 'scan':
 need('Staff','Admin');
 $code=clean($in['code']??'',255);
 $r=q("SELECT r.*,u.full_name,u.phone,a.room_name,DATEDIFF(r.check_out_date,r.check_in_date)*a.rate_per_night total,(SELECT COALESCE(SUM(CASE WHEN p.transaction_type='Payment' THEN p.amount ELSE -p.amount END),0) FROM payments p WHERE p.reservation_id=r.reservation_id AND p.status='Approved') amount_paid FROM reservations r JOIN users u ON u.user_id=r.guest_id JOIN accommodations a ON a.room_id=r.room_id WHERE qr_code_hash=?",[$code])->fetch();
 if(!$r||!in_array($r['status'],['Confirmed','Checked-In'],true))out(['error'=>'Invalid, expired, or already used QR code'],404);
 $r['next_action']=$r['status']=='Confirmed'?'Check-In':'Check-Out';
 $r['remaining_balance']=max(0,(float)$r['total']-(float)$r['amount_paid']);$r['checkout_overdue']=$r['status']==='Checked-In'&&checkoutOverdue($r['check_out_date']);
 $checkoutTime=q("SELECT setting_value FROM resort_settings WHERE setting_key='check_out_time'")->fetchColumn()?:'12:00';$r['checkout_due_at']=$r['check_out_date'].' '.$checkoutTime;
 out($r);
case 'checkqr':
 need('Staff','Admin');$code=clean($in['code']??'',255);$pdo->beginTransaction();
 $r=q("SELECT r.*,u.full_name,u.email,u.phone,a.room_name,DATEDIFF(r.check_out_date,r.check_in_date)*a.rate_per_night total FROM reservations r JOIN users u ON u.user_id=r.guest_id JOIN accommodations a ON a.room_id=r.room_id WHERE qr_code_hash=? FOR UPDATE",[$code])->fetch();
 if(!$r||!in_array($r['status'],['Confirmed','Checked-In'],true)){$pdo->rollBack();out(['error'=>'This QR was already used or has expired.'],409);}
 $next=$r['status']=='Confirmed'?'Checked-In':'Completed';$nextCode=$next=='Checked-In'?$code:null;
 if($next==='Checked-In'){$checkInAt=$r['check_in_at']?:date('Y-m-d H:i:s');q("UPDATE reservations SET status=?,qr_code_hash=?,check_in_at=COALESCE(check_in_at,?) WHERE reservation_id=? AND qr_code_hash=?",[$next,$nextCode,$checkInAt,$r['reservation_id'],$code]);}
 else q("UPDATE reservations SET status=?,qr_code_hash=? WHERE reservation_id=? AND qr_code_hash=?",[$next,$nextCode,$r['reservation_id'],$code]);
 if($next=='Checked-In')q("UPDATE accommodations SET operational_status='Occupied',is_available=0 WHERE room_id=?",[$r['room_id']]);
 if($next=='Completed')housekeepingCreateTask((int)$r['room_id'],$r['reservation_id']);
 $r['status']=$next;$r['qr_code_hash']=$nextCode;if($next==='Checked-In')$r['check_in_at']=$checkInAt;$pdo->commit();
 if($next==='Completed')$r['email_sent']=!empty($r['email'])&&sendEmail($r['email'],'Thank you for staying at MNB Resort',checkoutThankYouEmail($r));
 audit('Booking '.$next,"Booking #{$r['reservation_id']} · QR scan");notify($r['guest_id'],'Booking '.$next,"Your booking #{$r['reservation_id']} is now $next.",'booking',$r['reservation_id']);out($r);
case 'housekeepingdashboard':
 $u=need('Admin','Housekeeping');
 $staffFilter=$u['user_role']=='Housekeeping'? ' AND ht.assigned_staff_id='.((int)$u['user_id']):'';
 $tasks=q("SELECT ht.*,a.room_name,a.category room_type,u.full_name staff_name FROM housekeeping_tasks ht JOIN accommodations a ON a.room_id=ht.room_id LEFT JOIN users u ON u.user_id=ht.assigned_staff_id WHERE 1".$staffFilter." ORDER BY ht.created_at DESC LIMIT 300")->fetchAll();
 $rooms=q("SELECT room_id,room_name,category,operational_status,maintenance_notes FROM accommodations WHERE is_archived=0 ORDER BY room_name")->fetchAll();
 $staff=q("SELECT u.user_id,u.full_name,COUNT(ht.id) assigned_tasks,SUM(ht.status IN ('Approved','Completed')) completed_tasks,SUM(ht.status IN ('Pending','Assigned','Accepted','In Progress','Paused','Awaiting Inspection')) pending_tasks FROM users u LEFT JOIN housekeeping_tasks ht ON ht.assigned_staff_id=u.user_id WHERE u.user_role='Housekeeping' GROUP BY u.user_id,u.full_name ORDER BY u.full_name")->fetchAll();
 $activity=q("SELECT al.*,u.full_name,a.room_name FROM housekeeping_activity_logs al LEFT JOIN users u ON u.user_id=al.user_id LEFT JOIN accommodations a ON a.room_id=al.room_id ORDER BY al.created_at DESC LIMIT 50")->fetchAll();
 $overdue=q("SELECT COUNT(*) FROM housekeeping_tasks WHERE expected_completion_at IS NOT NULL AND expected_completion_at<NOW() AND status NOT IN ('Approved','Cancelled')")->fetchColumn();
 out(['rooms'=>$rooms,'tasks'=>$tasks,'staff'=>$staff,'activity'=>$activity,'overdue'=>(int)$overdue,'checklist'=>q("SELECT * FROM housekeeping_checklist_items WHERE is_active=1 ORDER BY category,item_name")->fetchAll()]);
case 'housekeepingtasks':
 $u=need('Admin','Housekeeping');$filter=$u['user_role']=='Housekeeping'?' AND ht.assigned_staff_id='.((int)$u['user_id']):'';out(q("SELECT ht.*,a.room_name,a.category room_type,u.full_name staff_name FROM housekeeping_tasks ht JOIN accommodations a ON a.room_id=ht.room_id LEFT JOIN users u ON u.user_id=ht.assigned_staff_id WHERE 1".$filter." ORDER BY ht.created_at DESC")->fetchAll());
case 'housekeepingstaff':
 need('Admin');out(q("SELECT user_id,full_name,email,is_active,profile_photo FROM users WHERE user_role='Housekeeping' ORDER BY full_name")->fetchAll());
case 'housekeepingcreate':
 need('Admin');$room=(int)($in['room_id']??0);$staff=(int)($in['assigned_staff_id']??0);$category=clean($in['task_category']??'Regular Room Cleaning',80);$description=clean($in['description']??'',500);$priority=in_array($in['priority']??'Normal',['Low','Normal','High','Urgent'],true)?$in['priority']:'Normal';$expected=clean($in['expected_completion_at']??'',30)?:null;
 if(!$room)out(['error'=>'Choose a room'],422);if($staff){$valid=q("SELECT 1 FROM users WHERE user_id=? AND user_role='Housekeeping' AND is_active=1",[$staff])->fetch();if(!$valid)out(['error'=>'Choose an active housekeeping staff account'],422);}
 $existing=q("SELECT id FROM housekeeping_tasks WHERE room_id=? AND status NOT IN ('Approved','Rejected','Cancelled')",[$room])->fetchColumn();if($existing)out(['error'=>'This room already has an active housekeeping task'],409);
 $pdo->beginTransaction();$taskId=housekeepingCreateTask($room,null,$category,$description,$priority,$staff?:null,$expected?$expected:null);$pdo->commit();out(['ok'=>1,'task_id'=>$taskId]);
case 'housekeepingaction':
 $u=need('Admin','Housekeeping');$id=(int)($in['task_id']??0);$action=$in['action']??'';$task=q("SELECT * FROM housekeeping_tasks WHERE id=? FOR UPDATE",[$id])->fetch();if(!$task)out(['error'=>'Task not found'],404);if($u['user_role']=='Housekeeping'&&(int)$task['assigned_staff_id']!=(int)$u['user_id'])out(['error'=>'This task is not assigned to you'],403);
 $transitions=['Accept'=>['Assigned','Accepted'], 'Start'=>['Accepted','In Progress'], 'Pause'=>['In Progress','Paused'], 'Resume'=>['Paused','In Progress'], 'Complete'=>['In Progress','Awaiting Inspection']];
 if(!isset($transitions[$action])&&!in_array($action,['Cancel','Reassign'],true))out(['error'=>'Unknown task action'],422);
 if($u['user_role']=='Housekeeping'){$t=$transitions[$action]??null;if(!$t||$task['status']!=$t[0])out(['error'=>'This action is not valid for the current task status'],422);}
 $pdo->beginTransaction();$room=(int)$task['room_id'];
 if($action=='Accept'){q("UPDATE housekeeping_tasks SET status='Accepted',accepted_at=COALESCE(accepted_at,NOW()) WHERE id=?",[$id]);housekeepingLog('Task accepted','Housekeeping staff accepted the task.',(int)$room,$id);}
 if($action=='Start'){q("UPDATE housekeeping_tasks SET status='In Progress',started_at=COALESCE(started_at,NOW()) WHERE id=?",[$id]);q("UPDATE accommodations SET operational_status='Cleaning',is_available=0 WHERE room_id=?",[$room]);housekeepingLog('Cleaning started','Cleaning activity started.',(int)$room,$id);}
 if($action=='Pause'){q("UPDATE housekeeping_tasks SET status='Paused',paused_at=NOW() WHERE id=?",[$id]);housekeepingLog('Task paused','Cleaning activity paused.',(int)$room,$id);}
 if($action=='Resume'){q("UPDATE housekeeping_tasks SET status='In Progress',resumed_at=NOW() WHERE id=?",[$id]);housekeepingLog('Cleaning resumed','Cleaning activity resumed.',(int)$room,$id);}
 if($action=='Complete'){q("UPDATE housekeeping_tasks SET status='Awaiting Inspection',completed_at=NOW(),cleaning_notes=? WHERE id=?",[clean($in['cleaning_notes']??'',1000),$id]);q("UPDATE accommodations SET operational_status='Under Inspection',is_available=0 WHERE room_id=?",[$room]);q("INSERT IGNORE INTO housekeeping_inspections(housekeeping_task_id,room_id,inspection_result) VALUES(?,?,'Pending')",[$id,$room]);housekeepingLog('Cleaning completed','Cleaning completed and submitted for inspection.',(int)$room,$id);$admins=q("SELECT user_id FROM users WHERE user_role='Admin' AND is_active=1")->fetchAll(PDO::FETCH_COLUMN);foreach($admins as $admin)housekeepingNotify((int)$admin,'Room awaiting inspection','A cleaned room is ready for inspection.',(int)$room,$id);}
 if($action=='Cancel'){need('Admin');q("UPDATE housekeeping_tasks SET status='Cancelled',cancellation_reason=? WHERE id=?",[clean($in['reason']??'',500),$id]);q("UPDATE accommodations SET operational_status='Dirty',is_available=0 WHERE room_id=?",[$room]);housekeepingLog('Task cancelled','Housekeeping task cancelled.',(int)$room,$id);}
 if($action=='Reassign'){need('Admin');$staff=(int)($in['assigned_staff_id']??0);$valid=q("SELECT 1 FROM users WHERE user_id=? AND user_role='Housekeeping' AND is_active=1",[$staff])->fetch();if(!$valid){$pdo->rollBack();out(['error'=>'Choose an active housekeeping staff account'],422);}q("UPDATE housekeeping_tasks SET assigned_staff_id=?,status='Assigned',assigned_at=NOW() WHERE id=?",[$staff,$id]);housekeepingNotify($staff,'Housekeeping task reassigned','A housekeeping task was reassigned to you.',(int)$room,$id);housekeepingLog('Task reassigned','Housekeeping task reassigned.',(int)$room,$id);}
 $pdo->commit();out(['ok'=>1]);
case 'housekeepinginspect':
 $u=need('Admin');$id=(int)($in['task_id']??0);$decision=$in['decision']??'';if(!in_array($decision,['Approved','Rejected'],true))out(['error'=>'Choose Approved or Rejected'],422);$task=q("SELECT * FROM housekeeping_tasks WHERE id=? FOR UPDATE",[$id])->fetch();if(!$task)out(['error'=>'Task not found'],404);if($task['status']!='Awaiting Inspection')out(['error'=>'This task is not awaiting inspection'],422);
 $pdo->beginTransaction();$inspectionId=q("SELECT id FROM housekeeping_inspections WHERE housekeeping_task_id=?",[$id])->fetchColumn();if(!$inspectionId){q("INSERT INTO housekeeping_inspections(housekeeping_task_id,room_id,inspected_by,inspection_result,inspection_notes,rejection_reason,inspected_at) VALUES(?,?,?,?,?,?,NOW())",[$id,$task['room_id'],$u['user_id'],$decision,clean($in['inspection_notes']??'',1000),$decision=='Rejected'?clean($in['rejection_reason']??'',500):null]);$inspectionId=(int)$pdo->lastInsertId();}else q("UPDATE housekeeping_inspections SET inspected_by=?,inspection_result=?,inspection_notes=?,rejection_reason=?,inspected_at=NOW() WHERE id=?",[$u['user_id'],$decision,clean($in['inspection_notes']??'',1000),$decision=='Rejected'?clean($in['rejection_reason']??'',500):null,$inspectionId]);
 foreach(($in['results']??[]) as $result){$item=(int)($result['item_id']??0);$pass=in_array($result['result']??'',['Passed','Failed'],true)?$result['result']:'Failed';if($item)q("INSERT INTO housekeeping_checklist_results(inspection_id,checklist_item_id,result,remarks) VALUES(?,?,?,?) ON DUPLICATE KEY UPDATE result=VALUES(result),remarks=VALUES(remarks)",[$inspectionId,$item,$pass,clean($result['remarks']??'',500)]);}
 if($decision=='Approved'){q("UPDATE housekeeping_tasks SET status='Approved' WHERE id=?",[$id]);q("UPDATE accommodations SET operational_status='Available',is_available=1,maintenance_notes=NULL WHERE room_id=?",[$task['room_id']]);housekeepingLog('Inspection approved','Room passed inspection and is available.',(int)$task['room_id'],$id);}
 else{$reason=clean($in['rejection_reason']??'',500);if(!$reason){$pdo->rollBack();out(['error'=>'A rejection reason is required'],422);}q("UPDATE housekeeping_tasks SET status='Rejected' WHERE id=?",[$id]);q("UPDATE accommodations SET operational_status='Dirty',is_available=0 WHERE room_id=?",[$task['room_id']]);housekeepingCreateTask((int)$task['room_id'],$task['reservation_id'],$task['task_category'],'Follow-up cleaning after rejected inspection: '.$reason,'High',(int)($task['assigned_staff_id']??0));housekeepingLog('Inspection rejected','Room returned for cleaning: '.$reason,(int)$task['room_id'],$id);if($task['assigned_staff_id'])housekeepingNotify((int)$task['assigned_staff_id'],'Inspection rejected','The room cleaning was rejected. '.$reason,(int)$task['room_id'],$id);}
 $pdo->commit();out(['ok'=>1,'inspection_result'=>$decision]);
case 'housekeepingreport':
 need('Admin');$from=clean($in['from']??date('Y-m-01'),10);$to=clean($in['to']??date('Y-m-d'),10);$daily=q("SELECT DATE(created_at) report_date,COUNT(*) completed_tasks,SUM(status='Approved') approved_tasks,SUM(status='Rejected') rejected_tasks FROM housekeeping_tasks WHERE created_at BETWEEN ? AND DATE_ADD(?,INTERVAL 1 DAY) GROUP BY DATE(created_at) ORDER BY report_date",[$from,$to])->fetchAll();$staff=q("SELECT u.full_name,COUNT(ht.id) assigned_tasks,SUM(ht.status IN ('Approved','Completed')) completed_tasks,SUM(ht.expected_completion_at IS NOT NULL AND ht.expected_completion_at<NOW() AND ht.status NOT IN ('Approved','Cancelled')) overdue_tasks FROM users u LEFT JOIN housekeeping_tasks ht ON ht.assigned_staff_id=u.user_id AND ht.created_at BETWEEN ? AND DATE_ADD(?,INTERVAL 1 DAY) WHERE u.user_role='Housekeeping' GROUP BY u.user_id,u.full_name ORDER BY u.full_name",[$from,$to])->fetchAll();out(['daily'=>$daily,'staff'=>$staff]);
case 'housekeepingmaintenance':
 need('Admin');$room=(int)($in['room_id']??0);$action=$in['action']??'';$notes=clean($in['notes']??'',500);if(!in_array($action,['Start','Complete'],true))out(['error'=>'Choose Start or Complete'],422);$pdo->beginTransaction();if($action=='Start'){q("UPDATE accommodations SET operational_status='Under Maintenance',is_available=0,maintenance_notes=? WHERE room_id=?",[$notes,$room]);housekeepingLog('Maintenance started','Room placed under maintenance.',(int)$room,null);}else{q("UPDATE accommodations SET operational_status='Dirty',is_available=0,maintenance_notes=? WHERE room_id=?",[$notes,$room]);housekeepingCreateTask($room,null,'Deep Cleaning','Maintenance completed. Perform cleaning and inspection.','High');housekeepingLog('Maintenance completed','Maintenance completed; room returned to cleaning workflow.',(int)$room,null);}$pdo->commit();out(['ok'=>1]);
case 'housekeepingsetstatus':
 need('Admin');$room=(int)($in['room_id']??0);$status=$in['status']??'';$allowed=['Available','Occupied','Dirty','Cleaning','Under Inspection','Under Maintenance'];if(!$room||!in_array($status,$allowed,true))out(['error'=>'Choose a valid room status'],422);
 $roomRow=q("SELECT * FROM accommodations WHERE room_id=? FOR UPDATE",[$room])->fetch();if(!$roomRow)out(['error'=>'Room not found'],404);
 $pdo->beginTransaction();
 $activeTask=q("SELECT id,status FROM housekeeping_tasks WHERE room_id=? AND status NOT IN ('Approved','Cancelled') ORDER BY id DESC LIMIT 1",[$room])->fetch();
 if($status==='Available'){
  if($activeTask){q("UPDATE housekeeping_tasks SET status='Cancelled',cancellation_reason='Manually set Available by administrator' WHERE id=?",[$activeTask['id']]);}
  q("UPDATE accommodations SET operational_status='Available',is_available=1,maintenance_notes=NULL WHERE room_id=?",[$room]);
 }elseif($status==='Occupied'){
  q("UPDATE accommodations SET operational_status='Occupied',is_available=0 WHERE room_id=?",[$room]);
 }elseif($status==='Dirty'){
  q("UPDATE accommodations SET operational_status='Dirty',is_available=0 WHERE room_id=?",[$room]);
  if(!$activeTask)housekeepingCreateTask($room,null,'Post-Checkout Cleaning','Room marked Dirty and requires post-cleaning inspection.','Normal');
 }elseif($status==='Cleaning'){
  q("UPDATE accommodations SET operational_status='Cleaning',is_available=0 WHERE room_id=?",[$room]);
  if($activeTask)q("UPDATE housekeeping_tasks SET status='In Progress',started_at=COALESCE(started_at,NOW()) WHERE id=?",[$activeTask['id']]);else{$newTask=housekeepingCreateTask($room,null,'Regular Room Cleaning','Room marked for active cleaning.','Normal');q("UPDATE housekeeping_tasks SET status='In Progress',started_at=NOW() WHERE id=?",[$newTask]);}
 }elseif($status==='Under Inspection'){
  q("UPDATE accommodations SET operational_status='Under Inspection',is_available=0 WHERE room_id=?",[$room]);
  if($activeTask){q("UPDATE housekeeping_tasks SET status='Awaiting Inspection',completed_at=COALESCE(completed_at,NOW()) WHERE id=?",[$activeTask['id']]);q("INSERT IGNORE INTO housekeeping_inspections(housekeeping_task_id,room_id,inspection_result) VALUES(?,?,'Pending')",[$activeTask['id'],$room]);}else{$newTask=housekeepingCreateTask($room,null,'Room Inspection','Room marked as awaiting inspection.','Normal');q("UPDATE housekeeping_tasks SET status='Awaiting Inspection',completed_at=NOW() WHERE id=?",[$newTask]);q("INSERT IGNORE INTO housekeeping_inspections(housekeeping_task_id,room_id,inspection_result) VALUES(?,?,'Pending')",[$newTask,$room]);}
 }else{
  q("UPDATE accommodations SET operational_status='Under Maintenance',is_available=0 WHERE room_id=?",[$room]);
 }
 housekeepingLog('Room status changed','Room operational status changed to '.$status.'.',(int)$room,$activeTask['id']??null);
 $pdo->commit();out(['ok'=>1,'status'=>$status]);
case 'stats':
 need('Staff','Admin');$t=date('Y-m-d');
 out(['pending'=>q("SELECT COUNT(*) FROM reservations WHERE status='Pending'")->fetchColumn(),'arrivals'=>q("SELECT COUNT(*) FROM reservations WHERE status='Confirmed' AND check_in_date=?",[$t])->fetchColumn(),'inhouse'=>q("SELECT COUNT(*) FROM reservations WHERE status='Checked-In'")->fetchColumn(),'rooms'=>q("SELECT COUNT(*) FROM accommodations WHERE is_available=1")->fetchColumn(),'guests'=>q("SELECT COUNT(*) FROM users WHERE user_role='Guest'")->fetchColumn()]);
case 'threads':
 $u=need();
 $arch=(int)($_GET['arch']??0);
 $pc=userPhotoColumn();
 $channels=['Staff','Admin','Housekeeping'];
 $channel=$u['user_role']==='Housekeeping'?'Housekeeping':($u['user_role']==='Staff'?'Staff':($_GET['channel']??'Admin'));
 if(!in_array($channel,$channels,true))out(['error'=>'Choose a valid message recipient.'],422);
 if($u['user_role']==='Admin'){
  if($channel==='Admin'){
   $sql="SELECT u.user_id,u.full_name,u.user_role,u.`$pc` AS profile_photo,
   (SELECT message_text FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last,
   (SELECT sent_at FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last_at,
   (SELECT COUNT(*) FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND sender_id<>? AND is_read=0 AND is_archived=0) unread,
   ? channel
   FROM users u WHERE u.user_role='Guest' AND (?=0 OR EXISTS(SELECT 1 FROM messages m WHERE m.thread_id=u.user_id AND m.recipient_role=? AND m.is_archived=?))
   ORDER BY last_at DESC,u.full_name";
   out(q($sql,[$channel,$arch,$channel,$arch,$channel,$u['user_id'],$channel,$arch,$channel,$arch])->fetchAll());
  }
  $contactRole=$channel;
  $sql="SELECT u.user_id,u.full_name,u.user_role,u.`$pc` AS profile_photo,
   (SELECT message_text FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last,
   (SELECT sent_at FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last_at,
   (SELECT COUNT(*) FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND sender_id<>? AND is_read=0 AND is_archived=0) unread,
   ? channel
   FROM users u WHERE ((u.user_role=? AND u.is_active=1 AND (?=0 OR EXISTS(SELECT 1 FROM messages m WHERE m.thread_id=u.user_id AND m.recipient_role=? AND m.is_archived=?)))
   OR (u.user_role='Guest' AND EXISTS(SELECT 1 FROM messages m WHERE m.thread_id=u.user_id AND m.recipient_role=? AND m.is_archived=?)))
   ORDER BY last_at DESC,u.full_name";
  out(q($sql,[$channel,$arch,$channel,$arch,$channel,$u['user_id'],$channel,$contactRole,$arch,$channel,$arch,$channel,$arch])->fetchAll());
 }
 if($u['user_role']==='Guest'){
  $roleFilter="u.user_role IN ('Staff','Admin','Housekeeping')";
  $sql="SELECT u.user_id,u.full_name,u.user_role,u.`$pc` AS profile_photo,
   (SELECT message_text FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last,
   (SELECT sent_at FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last_at,
   (SELECT COUNT(*) FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND sender_id<>? AND is_read=0 AND is_archived=0) unread,
   ? channel
   FROM users u WHERE $roleFilter
   AND EXISTS(SELECT 1 FROM messages m WHERE m.thread_id=u.user_id AND m.recipient_role=? AND m.is_archived=?)
   ORDER BY last_at DESC,u.full_name";
  out(q($sql,[$channel,$arch,$channel,$arch,$channel,$u['user_id'],$channel,$channel,$arch])->fetchAll());
 }
 $guestThreads=q("SELECT u.user_id,u.full_name,u.user_role,u.`$pc` AS profile_photo,
   (SELECT message_text FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last,
   (SELECT sent_at FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last_at,
   (SELECT COUNT(*) FROM messages WHERE thread_id=u.user_id AND recipient_role=? AND sender_id<>? AND is_read=0 AND is_archived=0) unread,
   ? channel
   FROM users u WHERE u.user_role='Guest' AND EXISTS(SELECT 1 FROM messages m WHERE m.thread_id=u.user_id AND m.recipient_role=? AND m.is_archived=?)",
   [$channel,$arch,$channel,$arch,$channel,$u['user_id'],$channel,$channel,$arch])->fetchAll();
 $directThreads=q("SELECT u.user_id,u.full_name,u.user_role,u.`$pc` AS profile_photo,
   (SELECT message_text FROM messages WHERE thread_id=? AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last,
   (SELECT sent_at FROM messages WHERE thread_id=? AND recipient_role=? AND is_archived=? ORDER BY message_id DESC LIMIT 1) last_at,
   (SELECT COUNT(*) FROM messages WHERE thread_id=? AND recipient_role=? AND sender_id<>? AND is_read=0 AND is_archived=0) unread,
   ? channel
   FROM users u WHERE u.user_role='Admin' AND EXISTS(SELECT 1 FROM messages m WHERE m.thread_id=? AND m.recipient_role=? AND m.sender_id=u.user_id AND m.is_archived=?)",
   [$u['user_id'],$channel,$arch,$u['user_id'],$channel,$arch,$u['user_id'],$channel,$u['user_id'],$channel,$u['user_id'],$channel,$arch])->fetchAll();
 $threads=array_merge($guestThreads,$directThreads);
 usort($threads,function($a,$b){return strcmp((string)($b['last_at']??''),(string)($a['last_at']??''));});
 out($threads);
case 'msgs':
 $u=need();$guest=$u['user_role']==='Guest';$g=$guest?$u['user_id']:(int)($_GET['g']??0);
 $channels=['Staff','Admin','Housekeeping'];$channel=$guest?($_GET['channel']??'Staff'):($u['user_role']==='Housekeeping'?'Housekeeping':($u['user_role']==='Staff'?'Staff':($_GET['channel']??'Admin')));
 if(!in_array($channel,$channels,true))out(['error'=>'Choose a valid message recipient.'],422);
 $pc=userPhotoColumn();$target=$guest?$u:q("SELECT user_id,full_name,`$pc` AS profile_photo,user_role FROM users WHERE user_id=?",[$g])->fetch();
 if(!$target)out(['error'=>'Conversation not found.'],404);
 $direct=($u['user_role']==='Admin'&&(($channel==='Staff'&&$target['user_role']==='Staff')||($channel==='Housekeeping'&&$target['user_role']==='Housekeeping')))
  ||(in_array($u['user_role'],['Staff','Housekeeping'],true)&&$target['user_role']==='Admin');
 if($u['user_role']==='Admin'){
  $validTarget=$channel==='Admin'?$target['user_role']==='Guest':in_array($target['user_role'],['Guest',$channel],true);
  if(!$validTarget)out(['error'=>'Choose a contact in this message channel.'],422);
 }elseif($guest){
  if($target['user_role']!=='Guest')out(['error'=>'Customer conversation not found.'],404);
 }elseif(!in_array($target['user_role'],['Guest','Admin'],true)||($target['user_role']==='Admin'&&!$direct)){
  out(['error'=>'Conversation not found.'],404);
 }
 $threadId=$direct&&$u['user_role']!=='Admin'?(int)$u['user_id']:$g;
 if($direct&&$u['user_role']!=='Admin'&&!q("SELECT 1 FROM messages WHERE thread_id=? AND recipient_role=? AND sender_id=? LIMIT 1",[$threadId,$channel,$g])->fetch())out(['error'=>'This direct conversation has not been started by Admin.'],404);
 $arch=(int)($_GET['arch']??0);
 $readSql=$guest?"UPDATE messages SET is_read=1 WHERE thread_id=? AND recipient_role=? AND sender_id<>? AND is_archived=0 AND is_read=0":"UPDATE messages SET is_read=1 WHERE thread_id=? AND recipient_role=? AND sender_id=? AND is_archived=0 AND is_read=0";
 q($readSql,[$threadId,$channel,$guest?$threadId:$g]);
 $after=max(0,(int)($_GET['after']??0));$messageSql="SELECT m.*,s.full_name,s.user_role,s.`$pc` AS profile_photo FROM messages m JOIN users s ON s.user_id=m.sender_id WHERE thread_id=? AND recipient_role=? AND is_archived=?";$messageParams=[$threadId,$channel,$arch];if($after){$messageSql.=" AND message_id>?";$messageParams[]=$after;}$messageSql.=" ORDER BY message_id";
 out(['name'=>$target['full_name']??'MNB Resort','profile_photo'=>$target['profile_photo']??null,'user_role'=>$target['user_role']??'','channel'=>$channel,'rows'=>q($messageSql,$messageParams)->fetchAll(),'read_through'=>(int)q("SELECT COALESCE(MAX(message_id),0) FROM messages WHERE thread_id=? AND recipient_role=? AND sender_id=? AND is_read=1 AND is_archived=0",[$threadId,$channel,$u['user_id']])->fetchColumn()]);
case 'send':
 $u=need();$guest=$u['user_role']==='Guest';$g=$guest?(int)$u['user_id']:(int)($in['g']??0);$t=clean($in['text']??'',1000);$channels=['Staff','Admin','Housekeeping'];$channel=$guest?($in['channel']??'Staff'):($u['user_role']==='Housekeeping'?'Housekeeping':($u['user_role']==='Staff'?'Staff':($in['channel']??'Admin')));
 if(!$g||!$t)out(['error'=>'Empty message'],422);
 if(!in_array($channel,$channels,true))out(['error'=>'Choose a valid message recipient.'],422);
 $target=$guest?$u:q("SELECT user_id,user_role FROM users WHERE user_id=?",[$g])->fetch();
 if(!$target)out(['error'=>'Conversation not found.'],404);
 $direct=($u['user_role']==='Admin'&&(($channel==='Staff'&&$target['user_role']==='Staff')||($channel==='Housekeeping'&&$target['user_role']==='Housekeeping')))
  ||(in_array($u['user_role'],['Staff','Housekeeping'],true)&&$target['user_role']==='Admin');
 if($u['user_role']==='Admin'){
  if($channel==='Admin'&&$target['user_role']!=='Guest')out(['error'=>'Choose a customer for this message channel.'],422);
  if($channel!=='Admin'&&!in_array($target['user_role'],['Guest',$channel],true))out(['error'=>'Choose a contact in this message channel.'],422);
 }elseif(!$guest&&$target['user_role']==='Admin'){
  if(!$direct||$channel!==$u['user_role']||!q("SELECT 1 FROM messages WHERE thread_id=? AND recipient_role=? AND sender_id=? LIMIT 1",[$u['user_id'],$channel,$g])->fetch())out(['error'=>'This direct conversation has not been started by Admin.'],404);
 }elseif(!$guest&&$target['user_role']!=='Guest'){
  out(['error'=>'Conversation not found.'],404);
 }
 $threadId=$direct&&$u['user_role']!=='Admin'?(int)$u['user_id']:$g;
 $firstGuestMessage=$guest&&!q("SELECT 1 FROM messages WHERE thread_id=? AND recipient_role=? LIMIT 1",[$g,$channel])->fetch();
 q("INSERT INTO messages(thread_id,sender_id,message_text,recipient_role) VALUES(?,?,?,?)",[$threadId,$u['user_id'],$t,$channel]);
 if($firstGuestMessage){$staff=q("SELECT user_id FROM users WHERE user_role=? AND is_active=1 ORDER BY user_id LIMIT 1",[$channel])->fetchColumn();if($staff)q("INSERT INTO messages(thread_id,sender_id,message_text,recipient_role) VALUES(?,?,?,?)",[$g,$staff,'Hello and welcome to MNB Resort! How can we help you today?',$channel]);}
 out(['ok'=>1]);
case 'archivethread':
 $u=need('Staff','Admin');$g=(int)($in['g']??0);$channel=$u['user_role']==='Staff'?'Staff':($in['channel']??'Admin');if(!in_array($channel,['Staff','Admin','Housekeeping'],true))out(['error'=>'Choose a valid message recipient.'],422);$threadId=$g;if($u['user_role']==='Staff'&&q("SELECT 1 FROM users WHERE user_id=? AND user_role='Admin'",[$g])->fetch())$threadId=(int)$u['user_id'];$arch=empty($in['arch'])?0:1;if(!q("SELECT 1 FROM messages WHERE thread_id=? AND recipient_role=? LIMIT 1",[$threadId,$channel])->fetch())out(['error'=>'Conversation not found'],404);q("UPDATE messages SET is_archived=? WHERE thread_id=? AND recipient_role=?",[$arch,$threadId,$channel]);audit($arch?'Conversation archived':'Conversation restored',"Conversation #$g · $channel messages");out(['ok'=>1]);
case 'delthread':
 $u=need('Staff','Admin');$g=(int)($in['g']??0);$channel=$u['user_role']==='Staff'?'Staff':($in['channel']??'Admin');if(!in_array($channel,['Staff','Admin','Housekeeping'],true))out(['error'=>'Choose a valid message recipient.'],422);$threadId=$g;if($u['user_role']==='Staff'&&q("SELECT 1 FROM users WHERE user_id=? AND user_role='Admin'",[$g])->fetch())$threadId=(int)$u['user_id'];if(!q("SELECT 1 FROM messages WHERE thread_id=? AND recipient_role=? LIMIT 1",[$threadId,$channel])->fetch())out(['error'=>'Conversation not found'],404);q("DELETE FROM messages WHERE thread_id=? AND recipient_role=?",[$threadId,$channel]);audit('Conversation deleted',"Conversation #$g · $channel messages");out(['ok'=>1]);
case 'report':
 need('Staff','Admin');$p=$_GET['p']??'day';$d=(string)($_GET['d']??date('Y-m-d'));
 $f=['day'=>['%Y-%m-%d',10],'month'=>['%Y-%m',7],'year'=>['%Y',4]][$p]??['%Y-%m-%d',10];
 out(q("SELECT r.*,u.full_name,u.phone,a.room_name,a.rate_per_night,DATEDIFF(r.check_out_date,r.check_in_date) nights FROM reservations r JOIN users u ON u.user_id=r.guest_id JOIN accommodations a ON a.room_id=r.room_id WHERE DATE_FORMAT(r.check_in_date,?)=? ORDER BY r.check_in_date",[$f[0],substr($d,0,$f[1])])->fetchAll());
case 'notifications':
 $u=need();q("INSERT INTO notifications(user_id,title,message,notification_type,reservation_id) SELECT r.guest_id,'Upcoming reservation reminder',CONCAT('Booking #',r.reservation_id,' check-in is on ',DATE_FORMAT(r.check_in_date,'%b %e, %Y'),'.'), 'reminder',r.reservation_id FROM reservations r WHERE r.status IN ('Confirmed','Checked-In') AND r.check_in_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(),INTERVAL 3 DAY) AND NOT EXISTS(SELECT 1 FROM notifications n WHERE n.user_id=r.guest_id AND n.reservation_id=r.reservation_id AND n.notification_type='reminder')");out(q("SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 100",[$u['user_id']])->fetchAll());
case 'readnotifications':
 $u=need();q("UPDATE notifications SET is_read=1 WHERE user_id=?",[$u['user_id']]);out(['ok'=>1]);
case 'announce':
 need('Staff','Admin');$title=clean($in['title']??'',120);$message=clean($in['message']??'',500);if(!$title||!$message)out(['error'=>'Announcement title and message are required'],422);$guests=q("SELECT user_id FROM users WHERE user_role='Guest' AND is_active=1")->fetchAll(PDO::FETCH_COLUMN);foreach($guests as $uid)notify($uid,$title,$message,'announcement');audit('Announcement sent',$title);out(['ok'=>1,'count'=>count($guests)]);
case 'favorites':
 $u=need('Guest');out(q("SELECT a.* FROM favorites f JOIN accommodations a ON a.room_id=f.room_id WHERE f.user_id=? AND a.is_archived=0 ORDER BY f.created_at DESC",[$u['user_id']])->fetchAll());
case 'togglefavorite':
 $u=need('Guest');$room=(int)($in['room']??0);$r=q("SELECT room_id FROM accommodations WHERE room_id=? AND is_archived=0",[$room])->fetchColumn();if(!$r)out(['error'=>'Room is unavailable'],404);$has=q("SELECT 1 FROM favorites WHERE user_id=? AND room_id=?",[$u['user_id'],$room])->fetchColumn();if($has){q("DELETE FROM favorites WHERE user_id=? AND room_id=?",[$u['user_id'],$room]);out(['saved'=>0]);}q("INSERT INTO favorites(user_id,room_id) VALUES(?,?)",[$u['user_id'],$room]);out(['saved'=>1]);
case 'payments':
 $u=need('Guest');$saved=q("SELECT setting_key,setting_value FROM resort_settings WHERE setting_key IN ('downpayment_percent','gcash_account_name','gcash_account_number','gcash_qr_url')")->fetchAll();$settings=[];foreach($saved as $setting)$settings[$setting['setting_key']]=$setting['setting_value'];out(['settings'=>['downpayment_percent'=>(float)($settings['downpayment_percent']??20),'gcash_account_name'=>$settings['gcash_account_name']??'','gcash_account_number'=>$settings['gcash_account_number']??'','gcash_qr_url'=>$settings['gcash_qr_url']??''],'history'=>q("SELECT p.*,r.check_in_date,r.check_out_date,a.room_name FROM payments p JOIN reservations r ON r.reservation_id=p.reservation_id JOIN accommodations a ON a.room_id=r.room_id WHERE r.guest_id=? ORDER BY p.paid_at DESC",[$u['user_id']])->fetchAll(),'bookings'=>q("SELECT r.reservation_id,r.status,r.payment_status,r.downpayment_deadline_at,r.downpayment_amount,r.downpayment_percent,(SELECT p.status FROM payments p WHERE p.reservation_id=r.reservation_id AND p.payment_kind='Downpayment' ORDER BY p.payment_id DESC LIMIT 1) downpayment_proof_status,r.check_in_date,r.check_out_date,a.room_name,DATEDIFF(r.check_out_date,r.check_in_date)*a.rate_per_night total,(SELECT COALESCE(SUM(CASE WHEN p.transaction_type='Payment' THEN p.amount ELSE -p.amount END),0) FROM payments p WHERE p.reservation_id=r.reservation_id AND p.status='Approved') amount_paid FROM reservations r JOIN accommodations a ON a.room_id=r.room_id WHERE r.guest_id=? AND r.status<>'Cancelled' ORDER BY r.check_in_date DESC",[$u['user_id']])->fetchAll()]);
case 'recordpayment':
 need('Staff','Admin');$rid=(int)($in['reservation_id']??0);$amount=(float)($in['amount']??0);$method=clean($in['method']??'',40);$state=$in['payment_status']??'Paid';if(!in_array($state,['Paid','Unpaid'],true))out(['error'=>'Choose Paid or Unpaid'],422);$pdo->beginTransaction();$r=q("SELECT r.status,r.guest_id,DATEDIFF(r.check_out_date,r.check_in_date)*a.rate_per_night total FROM reservations r JOIN accommodations a ON a.room_id=r.room_id WHERE r.reservation_id=? FOR UPDATE",[$rid])->fetch();if(!$r){$pdo->rollBack();out(['error'=>'Booking not found'],404);}if($r['status']!=='Checked-In'){$pdo->rollBack();out(['error'=>'Payments can only be recorded after check-in.'],422);}$paid=(float)q("SELECT COALESCE(SUM(CASE WHEN transaction_type='Payment' THEN amount ELSE -amount END),0) FROM payments WHERE reservation_id=? AND status='Approved'",[$rid])->fetchColumn();$remaining=max(0,(float)$r['total']-$paid);if($state==='Unpaid'){if($paid>0.005){$pdo->rollBack();out(['error'=>'A booking with recorded payments cannot be changed to Unpaid. Record a refund instead.'],422);}q("UPDATE reservations SET payment_status='Unpaid' WHERE reservation_id=?",[$rid]);$pdo->commit();audit('Payment status updated',"Booking #$rid · Unpaid");out(['ok'=>1,'payment_status'=>'Unpaid','amount_paid'=>0]);}if($amount<=0||abs($amount-$remaining)>0.005||!in_array($method,['Cash','Bank transfer','GCash','Card','Other'],true)){$pdo->rollBack();out(['error'=>'Enter the full remaining amount and a valid payment method'],422);}q("INSERT INTO payments(reservation_id,amount,payment_method,transaction_type,status,recorded_by) VALUES(?,?,?,'Payment','Approved',?)",[$rid,$amount,$method,$_SESSION['u']['user_id']]);$new=$paid+$amount;$state=$new>=((float)$r['total'])?'Paid':'Partial';q("UPDATE reservations SET payment_status=? WHERE reservation_id=?",[$state,$rid]);$pdo->commit();audit('Payment recorded',"Booking #$rid · ".number_format($amount,2)." · $method");notify($r['guest_id'],'Payment received',"We recorded ".number_format($amount,2)." for booking #$rid via $method. Payment status: $state.",'payment',$rid);out(['ok'=>1,'payment_status'=>$state,'amount_paid'=>$new]);
case 'adminpayments':
 need('Staff','Admin');out(q("SELECT p.*,r.guest_id,r.status booking_status,u.full_name,a.room_name,r.check_in_date,r.check_out_date FROM payments p JOIN reservations r ON r.reservation_id=p.reservation_id JOIN users u ON u.user_id=r.guest_id JOIN accommodations a ON a.room_id=r.room_id ORDER BY (p.status='Pending') DESC,p.paid_at DESC LIMIT 500")->fetchAll());
case 'reviewpayment':
 $u=need('Staff','Admin');
 $id=(int)($in['id']??0);$state=$in['status']??'';
 if(!in_array($state,['Approved','Rejected'],true))out(['error'=>'Choose approve or reject'],422);
 $pdo->beginTransaction();
 $p=q("SELECT p.*,r.guest_id,r.status booking_status FROM payments p JOIN reservations r ON r.reservation_id=p.reservation_id WHERE p.payment_id=? FOR UPDATE",[$id])->fetch();
 if(!$p||$p['status']!=='Pending'){$pdo->rollBack();out(['error'=>'This transaction is no longer pending'],409);}
 $isDownpayment=$p['transaction_type']==='Payment'&&$p['payment_kind']==='Downpayment';
 if($state==='Approved'&&$isDownpayment&&$p['booking_status']!=='Pending'){$pdo->rollBack();out(['error'=>'This booking is no longer awaiting downpayment approval.'],422);}
 if($state==='Approved'&&$p['transaction_type']==='Payment'&&$p['payment_kind']!=='Downpayment'&&$p['booking_status']!=='Checked-In'){$pdo->rollBack();out(['error'=>'Balance payment proofs can only be approved after check-in.'],422);}
 q("UPDATE payments SET status=?,recorded_by=? WHERE payment_id=?",[$state,$u['user_id'],$id]);
 $net=(float)q("SELECT COALESCE(SUM(CASE WHEN transaction_type='Payment' THEN amount ELSE -amount END),0) FROM payments WHERE reservation_id=? AND status='Approved'",[$p['reservation_id']])->fetchColumn();
 $total=(float)q("SELECT DATEDIFF(r.check_out_date,r.check_in_date)*a.rate_per_night FROM reservations r JOIN accommodations a ON a.room_id=r.room_id WHERE r.reservation_id=?",[$p['reservation_id']])->fetchColumn();
 $paystate=$net<=0?'Unpaid':($net+0.005>=$total?'Paid':'Partial');
 q("UPDATE reservations SET payment_status=? WHERE reservation_id=?",[$paystate,$p['reservation_id']]);
 $cancelledDownpayment=$state==='Rejected'&&$isDownpayment&&$p['booking_status']==='Pending';
 if($state==='Approved'&&$isDownpayment){
  q("UPDATE reservations SET status='Confirmed',qr_code_hash=COALESCE(qr_code_hash,?) WHERE reservation_id=?",[bin2hex(random_bytes(32)),$p['reservation_id']]);
 }elseif($cancelledDownpayment){
  q("UPDATE reservations SET status='Cancelled',qr_code_hash=NULL WHERE reservation_id=? AND status='Pending'",[$p['reservation_id']]);
 }
 $pdo->commit();
 audit('Payment '.$state,"Transaction #$id · Booking #{$p['reservation_id']}");
 if($cancelledDownpayment)audit('Booking Cancelled',"Booking #{$p['reservation_id']} · downpayment proof rejected · Transaction #$id");
 if($p['transaction_type']==='Payment'){
  if($state==='Approved'&&$isDownpayment){
   notify($p['guest_id'],'Booking confirmed',"Your downpayment for booking #{$p['reservation_id']} was approved. Your booking is confirmed.",'booking',$p['reservation_id']);
   notifyBookingStaff('Downpayment approved',"Booking #{$p['reservation_id']} is confirmed after downpayment review.",(int)$p['reservation_id']);
  }elseif($state==='Approved'){
   notify($p['guest_id'],'Payment received',"Payment #$id for booking #{$p['reservation_id']} was approved.",'payment',$p['reservation_id']);
  }elseif($cancelledDownpayment){
   notify($p['guest_id'],'Booking cancelled',"The downpayment proof for booking #{$p['reservation_id']} was rejected, so the booking has been cancelled. Please contact the resort if you need assistance.",'booking',$p['reservation_id']);
   notifyBookingStaff('Booking cancelled after proof rejection',"Booking #{$p['reservation_id']} was cancelled after its downpayment proof was rejected.",(int)$p['reservation_id']);
  }else{
   notify($p['guest_id'],'Payment proof rejected',"The proof for booking #{$p['reservation_id']} was rejected. Please contact the resort for assistance.",'payment',$p['reservation_id']);
  }
 }
 out(['ok'=>1]);
case 'createrefund':
 $u=need('Admin');$id=(int)($in['payment_id']??0);$amount=(float)($in['amount']??0);$p=q("SELECT p.reservation_id,r.guest_id FROM payments p JOIN reservations r ON r.reservation_id=p.reservation_id WHERE p.payment_id=? AND p.transaction_type='Payment' AND p.payment_kind<>'Downpayment' AND p.status='Approved'",[$id])->fetch();if(!$p||$amount<=0)out(['error'=>'Downpayments are non-refundable. Choose a valid approved balance payment and refund amount.'],422);$refunded=(float)q("SELECT COALESCE(SUM(amount),0) FROM payments WHERE reservation_id=? AND transaction_type='Refund' AND status IN ('Pending','Approved')",[$p['reservation_id']])->fetchColumn();$received=(float)q("SELECT COALESCE(SUM(amount),0) FROM payments WHERE reservation_id=? AND transaction_type='Payment' AND payment_kind<>'Downpayment' AND status='Approved'",[$p['reservation_id']])->fetchColumn();if($amount>$received-$refunded+.005)out(['error'=>'Refund exceeds the refundable balance-payment amount'],422);q("INSERT INTO payments(reservation_id,amount,payment_method,transaction_type,status,recorded_by) VALUES(?,?, 'Refund','Refund','Pending',?)",[$p['reservation_id'],$amount,$u['user_id']]);$rid=$pdo->lastInsertId();audit('Refund requested',"Refund #$rid · Booking #{$p['reservation_id']} · ".number_format($amount,2));out(['ok'=>1]);
case 'reviews':
 $u=need();$rows=q("SELECT v.*,u.full_name,a.room_name FROM reviews v JOIN users u ON u.user_id=v.guest_id JOIN accommodations a ON a.room_id=v.room_id ".($u['user_role']=='Admin'?'':'WHERE v.is_hidden=0 ')."ORDER BY v.created_at DESC")->fetchAll();$mine=$u['user_role']=='Guest'?q("SELECT r.reservation_id,r.check_in_date,r.check_out_date,a.room_name,a.room_id FROM reservations r JOIN accommodations a ON a.room_id=r.room_id LEFT JOIN reviews v ON v.reservation_id=r.reservation_id WHERE r.guest_id=? AND r.status='Completed' AND v.review_id IS NULL ORDER BY r.check_out_date DESC",[$u['user_id']])->fetchAll():[];out(['reviews'=>$rows,'eligible'=>$mine]);
case 'submitreview':
 $u=need('Guest');$rid=(int)($in['reservation_id']??0);$rating=(int)($in['rating']??0);$body=clean($in['review']??'',1000);$r=q("SELECT room_id FROM reservations WHERE reservation_id=? AND guest_id=? AND status='Completed'",[$rid,$u['user_id']])->fetch();if(!$r||$rating<1||$rating>5||!$body)out(['error'=>'A completed stay, 1–5 star rating, and review text are required'],422);q("INSERT INTO reviews(reservation_id,guest_id,room_id,rating,review_text) VALUES(?,?,?,?,?)",[$rid,$u['user_id'],$r['room_id'],$rating,$body]);audit('Review submitted',"Booking #$rid · Guest #{$u['user_id']}");out(['ok'=>1]);
case 'reviewaction':
 need('Admin');$id=(int)($in['id']??0);$action=$in['action']??'';if($action=='hide'||$action=='show'){q("UPDATE reviews SET is_hidden=? WHERE review_id=?",[$action=='hide'?1:0,$id]);audit('Review '.$action,"Review #$id");}elseif($action=='reply'){$reply=clean($in['reply']??'',1000);if(!$reply)out(['error'=>'Reply cannot be empty'],422);q("UPDATE reviews SET admin_reply=? WHERE review_id=?",[$reply,$id]);audit('Review reply added',"Review #$id");}else out(['error'=>'Invalid review action'],422);out(['ok'=>1]);
case 'admintrend':
 need('Admin');
 $period=in_array($_GET['p']??'',['day','month','year'],true)?$_GET['p']:'month';
 $date=(string)($_GET['d']??date('Y-m-d'));
 if($period==='day'){
  $start=\DateTimeImmutable::createFromFormat('!Y-m-d',$date);
  if(!$start||$start->format('Y-m-d')!==$date)out(['error'=>'Choose a valid date'],422);
  $end=$start->modify('+1 day');$count=24;$group='HOUR(created_at)';$labelType='hour';
 }elseif($period==='month'){
  if(!preg_match('/^\d{4}-\d{2}$/',$date)||!checkdate((int)substr($date,5,2),1,(int)substr($date,0,4)))out(['error'=>'Choose a valid month'],422);
  $start=new \DateTimeImmutable($date.'-01');$end=$start->modify('first day of next month');$count=(int)$start->format('t');$group='DAY(created_at)';$labelType='day';
 }else{
  if(!preg_match('/^\d{4}$/',$date))out(['error'=>'Choose a valid year'],422);
  $start=new \DateTimeImmutable($date.'-01-01');$end=$start->modify('+1 year');$count=12;$group='MONTH(created_at)';$labelType='month';
 }
 $from=$start->format('Y-m-d H:i:s');$to=$end->format('Y-m-d H:i:s');
 $bookRows=q("SELECT $group period_value,COUNT(*) total FROM reservations WHERE created_at>=? AND created_at<? GROUP BY period_value",[$from,$to])->fetchAll();
 $revenueRows=q("SELECT $group period_value,COALESCE(SUM(CASE WHEN transaction_type='Payment' THEN amount ELSE -amount END),0) total FROM payments WHERE status='Approved' AND paid_at>=? AND paid_at<? GROUP BY period_value",[$from,$to])->fetchAll();
 $bookings=array_fill(0,$count,0);$revenue=array_fill(0,$count,0);
 foreach($bookRows as $row){$i=(int)$row['period_value']-($labelType==='hour'?0:1);if(isset($bookings[$i]))$bookings[$i]=(int)$row['total'];}
 foreach($revenueRows as $row){$i=(int)$row['period_value']-($labelType==='hour'?0:1);if(isset($revenue[$i]))$revenue[$i]=(float)$row['total'];}
 $labels=$labelType==='hour'?array_map(fn($i)=>sprintf('%02d:00',$i),range(0,23)):($labelType==='day'?array_map(fn($i)=>(string)($i+1),range(0,$count-1)):array_map(fn($i)=>date('M',mktime(0,0,0,$i+1,1)),range(0,11)));
 out(['labels'=>$labels,'bookings'=>$bookings,'revenue'=>$revenue]);
case 'adminsummary':
 need('Admin');$open=(int)q("SELECT COUNT(*) FROM accommodations WHERE is_available=1 AND is_archived=0")->fetchColumn();$inside=(int)q("SELECT COUNT(*) FROM reservations WHERE status='Checked-In'")->fetchColumn();out(['users'=>(int)q("SELECT COUNT(*) FROM users WHERE user_role='Guest'")->fetchColumn(),'bookings'=>(int)q("SELECT COUNT(*) FROM reservations")->fetchColumn(),'revenue'=>(float)q("SELECT COALESCE(SUM(CASE WHEN transaction_type='Payment' THEN amount ELSE -amount END),0) FROM payments WHERE status='Approved'")->fetchColumn(),'pending'=>(int)q("SELECT COUNT(*) FROM reservations WHERE status='Pending'")->fetchColumn(),'today'=>(int)q("SELECT COUNT(*) FROM reservations WHERE check_in_date=CURDATE()")->fetchColumn(),'upcoming'=>q("SELECT r.reservation_id,r.check_in_date,u.full_name,a.room_name FROM reservations r JOIN users u ON u.user_id=r.guest_id JOIN accommodations a ON a.room_id=r.room_id WHERE r.status='Confirmed' AND r.check_in_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(),INTERVAL 7 DAY) ORDER BY r.check_in_date LIMIT 8")->fetchAll(),'pending_payments'=>(int)q("SELECT COUNT(*) FROM reservations WHERE status IN ('Pending','Confirmed','Checked-In') AND payment_status IN ('Unpaid','Partial')")->fetchColumn(),'payment_proofs'=>(int)q("SELECT COUNT(*) FROM payments WHERE status='Pending' AND transaction_type='Payment'")->fetchColumn(),'rooms'=>$open,'occupied'=>$inside,'available'=>max(0,$open-$inside),'recent'=>q("SELECT x.*,u.full_name FROM admin_activity x LEFT JOIN users u ON u.user_id=x.user_id ORDER BY x.activity_id DESC LIMIT 8")->fetchAll()]);
case 'packages':
 $u=need();out(q("SELECT * FROM packages ".($u['user_role']=='Admin'?'':'WHERE is_active=1 AND is_archived=0')." ORDER BY item_type,name")->fetchAll());
case 'savepackage':
 need('Admin');$id=(int)($in['id']??0);$isNew=!$id;$type=in_array($in['type']??'',['Package','Add-on'],true)?$in['type']:'Package';$name=clean($in['name']??'',100);$desc=clean($in['description']??'',500);$price=max(0,(float)($in['price']??0));if(!$name)out(['error'=>'Package or add-on name required'],422);if($id)q("UPDATE packages SET item_type=?,name=?,description=?,price=? WHERE package_id=? AND is_archived=0",[$type,$name,$desc,$price,$id]);else{q("INSERT INTO packages(item_type,name,description,price) VALUES(?,?,?,?)",[$type,$name,$desc,$price]);$id=(int)$pdo->lastInsertId();}audit($isNew?'Package added':'Package updated',"$type · $name");out(['ok'=>1,'package_id'=>$id]);
case 'packageactive':
 need('Admin');$id=(int)($in['id']??0);$active=empty($in['active'])?0:1;$changed=q("UPDATE packages SET is_active=? WHERE package_id=? AND is_archived=0",[$active,$id]);if(!$changed->rowCount())out(['error'=>'Package or add-on not found.'],404);audit($active?'Package activated':'Package disabled',"Package #$id");out(['ok'=>1]);
case 'packagearchive':
 need('Admin');$id=(int)($in['id']??0);$archived=empty($in['archived'])?0:1;if(q("SELECT package_id FROM packages WHERE package_id=?",[$id])->fetchColumn()===false)out(['error'=>'Package or add-on not found.'],404);q("UPDATE packages SET is_archived=? WHERE package_id=?",[$archived,$id]);audit($archived?'Package archived':'Package restored',"Package #$id");out(['ok'=>1]);
case 'deletepackage':
 need('Admin');$id=(int)($in['id']??0);$package=q("SELECT name,is_archived FROM packages WHERE package_id=?",[$id])->fetch();if(!$package)out(['error'=>'Package or add-on not found.'],404);if(!(int)$package['is_archived'])out(['error'=>'Archive this item before permanently deleting it.'],422);q("DELETE FROM packages WHERE package_id=?",[$id]);audit('Package permanently deleted',"Package #$id · ".clean($package['name'],100));out(['ok'=>1]);
case 'settings':
 need();$defaults=['resort_name'=>'MNB Resort','resort_logo'=>'','contact_number'=>'','contact_email'=>'','address'=>'Papaya, Nasugbu, Batangas','check_in_time'=>'14:00','check_out_time'=>'12:00','cancellation_policy'=>'Unpaid bookings may be cancelled before check-in. Contact the resort for paid bookings.','payment_methods'=>'Cash, GCash, Bank transfer','downpayment_percent'=>'20','downpayment_deadline_hours'=>'24','gcash_account_name'=>'','gcash_account_number'=>'','gcash_qr_url'=>''];$saved=q("SELECT setting_key,setting_value FROM resort_settings")->fetchAll();foreach($saved as $s)$defaults[$s['setting_key']]=$s['setting_value'];out($defaults);
case 'savesettings':
 need('Admin');$percent=filter_var($in['downpayment_percent']??20,FILTER_VALIDATE_FLOAT);$hours=filter_var($in['downpayment_deadline_hours']??24,FILTER_VALIDATE_INT);$oldQr=(string)q("SELECT setting_value FROM resort_settings WHERE setting_key='gcash_qr_url'")->fetchColumn();$qr=trim((string)($in['gcash_qr_url']??''));if($percent===false||$percent<1||$percent>100)out(['error'=>'Downpayment percentage must be between 1 and 100.'],422);if($hours===false||$hours<1||$hours>168)out(['error'=>'Downpayment deadline must be between 1 and 168 hours.'],422);if(!empty($in['gcash_qr_image']))$qr=saveGcashQrImage($in['gcash_qr_image']);if($qr!==''&&!preg_match('#^/uploads/gcash-qr/[a-f0-9]{32}\.(?:jpg|png|webp)$#',$qr)&&(!filter_var($qr,FILTER_VALIDATE_URL)||!in_array(strtolower((string)parse_url($qr,PHP_URL_SCHEME)),['http','https'],true)))out(['error'=>'Choose a QR image or enter a valid HTTP or HTTPS image URL.'],422);$keys=['resort_name','resort_logo','contact_number','contact_email','address','check_in_time','check_out_time','cancellation_policy','payment_methods','downpayment_percent','downpayment_deadline_hours','gcash_account_name','gcash_account_number','gcash_qr_url'];foreach($keys as $k){$v=$k==='gcash_qr_url'?$qr:clean($in[$k]??'',1000);if($k==='downpayment_percent')$v=(string)$percent;if($k==='downpayment_deadline_hours')$v=(string)$hours;q("INSERT INTO resort_settings(setting_key,setting_value) VALUES(?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)",[$k,$v]);}if($oldQr!==$qr)deleteGcashQrImage($oldQr);audit('Resort settings updated','General resort profile, payment instructions, and downpayment policy');out(['ok'=>1]);
case 'activity':
 need('Admin');$after=max(0,(int)($_GET['after']??0));$order=$after?'ASC':'DESC';$sql="SELECT x.*,u.full_name,u.user_role FROM admin_activity x LEFT JOIN users u ON u.user_id=x.user_id ".($after?'WHERE x.activity_id>? ':'')."ORDER BY x.activity_id $order LIMIT 100";out(q($sql,$after?[$after]:[])->fetchAll());
case 'submitpayment':
 $u=need('Guest');$rid=(int)($in['reservation_id']??0);$amount=(float)($in['amount']??0);$method=clean($in['method']??'',40);$proof=$in['proof']??'';$kind=($in['kind']??'')==='Downpayment'?'Downpayment':'Balance';
 $r=q("SELECT r.guest_id,r.status,r.payment_status,r.downpayment_deadline_at,r.downpayment_amount,DATEDIFF(r.check_out_date,r.check_in_date)*a.rate_per_night total FROM reservations r JOIN accommodations a ON a.room_id=r.room_id WHERE r.reservation_id=? AND r.guest_id=?",[$rid,$u['user_id']])->fetch();
 if(!$r||$amount<=0||!in_array($method,['GCash','Bank transfer','Cash','Other'],true))out(['error'=>'Choose a valid booking, amount, and payment method.'],422);
 if($kind==='Downpayment'){if($r['status']!=='Pending'||$r['payment_status']!=='Unpaid'||!$r['downpayment_deadline_at']||$r['downpayment_deadline_at']<=(new \DateTimeImmutable('now',new \DateTimeZone('Asia/Manila')))->format('Y-m-d H:i:s')||$method!=='GCash')out(['error'=>'The downpayment deadline has passed or this booking is no longer awaiting a GCash downpayment.'],422);$required=(float)$r['downpayment_amount'];if($required<=0||abs($amount-$required)>0.005)out(['error'=>'Enter the exact required downpayment amount of ₱'.number_format($required,2).'.'],422);if(q("SELECT 1 FROM payments WHERE reservation_id=? AND payment_kind='Downpayment' AND status='Pending' LIMIT 1",[$rid])->fetch())out(['error'=>'A downpayment proof is already waiting for review.'],409);}
 elseif($r['status']!=='Checked-In')out(['error'=>'Balance payment proof can only be submitted after check-in.'],422);
 if(!preg_match('#^data:image/(jpeg|png|webp);base64,(.+)$#s',$proof,$m))out(['error'=>'Upload a JPEG, PNG, or WebP payment proof'],422);
 $bytes=base64_decode($m[2],true);$image=$bytes?getimagesizefromstring($bytes):false;if(!$bytes||strlen($bytes)>3e6||!$image||($image['mime']??'')!=='image/'.$m[1])out(['error'=>'Payment proof must be a valid JPEG, PNG, or WebP image under 3 MB'],422);
 $paid=(float)q("SELECT COALESCE(SUM(CASE WHEN transaction_type='Payment' THEN amount ELSE -amount END),0) FROM payments WHERE reservation_id=? AND status='Approved'",[$rid])->fetchColumn();
 $waiting=(float)q("SELECT COALESCE(SUM(CASE WHEN transaction_type='Payment' THEN amount ELSE -amount END),0) FROM payments WHERE reservation_id=? AND status='Pending'",[$rid])->fetchColumn();
 if($kind!=='Downpayment'&&$amount>$r['total']-$paid-$waiting+.005)out(['error'=>'Amount exceeds the remaining balance'],422);
 q("INSERT INTO payments(reservation_id,amount,payment_method,transaction_type,status,proof,payment_kind) VALUES(?,?,?,'Payment','Pending',?,?)",[$rid,$amount,$method,$proof,$kind]);audit($kind==='Downpayment'?'Downpayment proof submitted':'Payment proof submitted',"Booking #$rid · ".number_format($amount,2)." · $method");if($kind==='Downpayment')notifyBookingStaff('Downpayment proof submitted',"Booking #$rid has a GCash downpayment proof waiting for review.",$rid);out(['ok'=>1]);
case 'users': $u=need('Admin');$pc=userPhotoColumn();out(q("SELECT u.user_id,u.username,u.first_name,u.surname,u.full_name,u.email,u.phone,u.user_role,u.is_active,u.created_at,u.`$pc` AS profile_photo,(SELECT COUNT(*) FROM reservations r WHERE r.guest_id=u.user_id) bookings,(SELECT COUNT(*) FROM reservations r WHERE r.guest_id=u.user_id AND r.status='Completed') completed,(SELECT COUNT(*) FROM reservations r WHERE r.guest_id=u.user_id AND r.status='Cancelled') cancelled,(SELECT COALESCE(SUM(p.amount),0) FROM payments p JOIN reservations r ON r.reservation_id=p.reservation_id WHERE r.guest_id=u.user_id AND p.transaction_type='Payment' AND p.status='Approved') spent FROM users u ORDER BY u.user_role,u.full_name")->fetchAll());
case 'useractive':
 $u=need('Admin');$id=(int)($in['id']??0);$active=empty($in['active'])?0:1;if($id==$u['user_id'])out(['error'=>'You cannot deactivate your own account'],422);$changed=q("UPDATE users SET is_active=? WHERE user_id=? AND user_role IN ('Guest','Staff','Housekeeping')",[$active,$id]);if(!$changed->rowCount())out(['error'=>'User was not found or already has this status'],404);audit($active?'Account activated':'Account deactivated',"User #$id");out(['ok'=>1]);
case 'userdetail':
 need('Admin');$id=(int)($_GET['id']??0);$pc=userPhotoColumn();$user=q("SELECT user_id,username,first_name,surname,full_name,email,phone,address,created_at,`$pc` AS profile_photo FROM users WHERE user_id=? AND user_role='Guest'",[$id])->fetch();if(!$user)out(['error'=>'Customer not found'],404);$user['bookings']=q("SELECT r.*,a.room_name,a.rate_per_night,DATEDIFF(r.check_out_date,r.check_in_date) nights FROM reservations r JOIN accommodations a ON a.room_id=r.room_id WHERE r.guest_id=? ORDER BY r.created_at DESC",[$id])->fetchAll();$user['payments']=q("SELECT p.*,r.reservation_id FROM payments p JOIN reservations r ON r.reservation_id=p.reservation_id WHERE r.guest_id=? ORDER BY p.paid_at DESC",[$id])->fetchAll();out($user);
case 'adduser':
 need('Admin');$e=strtolower(clean($in['email']??''));$ro=in_array($in['role']??'',['Staff','Admin','Housekeeping'])?$in['role']:'Staff';$username=strtolower(clean($in['username']??'',32));$first=clean($in['first_name']??'',50);$surname=clean($in['surname']??'',50);$name=trim($first.' '.$surname);
 if(!preg_match('/^[a-z0-9._-]{3,32}$/',$username)||!$first||!$surname||mb_strlen($name)>100||!filter_var($e,FILTER_VALIDATE_EMAIL)||strlen($in['password']??'')<6)out(['error'=>'Enter a valid username, first name, surname, email, and password (6+ characters)'],422);
 if(q("SELECT 1 FROM users WHERE username=?",[$username])->fetch())out(['error'=>'Username already in use'],422);if(q("SELECT 1 FROM users WHERE email=?",[$e])->fetch())out(['error'=>'Email already in use'],422);
 q("INSERT INTO users(username,first_name,surname,full_name,email,phone,user_role,password_hash) VALUES(?,?,?,?,?,?,?,?)",[$username,$first,$surname,$name,$e,clean($in['phone']??'',20),$ro,password_hash($in['password'],PASSWORD_DEFAULT)]);$safe=htmlspecialchars($name,ENT_QUOTES,'UTF-8');sendEmail($e,'Welcome to MNB Resort','<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:28px;color:#20243a"><h2>Welcome to MNB Resort, '.$safe.'!</h2><p>Your '.$ro.' account has been created successfully by the resort administrator.</p><p>Please log in using the credentials provided by your administrator.</p></div>');audit('Staff account created',"$ro · $e");out(['ok'=>1]);
case 'deluser':
 $u=need('Admin');if((int)$in['id']==$u['user_id'])out(['error'=>'Cannot delete yourself'],422);
 $deleted=q("DELETE FROM users WHERE user_id=?",[(int)$in['id']]);if(!$deleted->rowCount())out(['error'=>'User not found'],404);audit('User deleted',"User #".(int)$in['id']);out(['ok'=>1]);
case 'myprofile': $u=need();$pc=userPhotoColumn();out(q("SELECT username,first_name,surname,full_name,email,phone,address,date_of_birth,`$pc` AS photo,user_role,created_at FROM users WHERE user_id=?",[$u['user_id']])->fetch());
case 'profilephoto':
 $u=need();$d=$in['photo']??'';
 if(!preg_match('#^data:image/(jpeg|png|webp);base64,(.+)$#',$d,$m))out(['error'=>'Choose a valid JPEG, PNG, or WebP photo'],422);
 $b=base64_decode($m[2],true);if(!$b||strlen($b)>3e6||!getimagesizefromstring($b))out(['error'=>'Photo must be a valid image under 3 MB'],422);
 $pc=userPhotoColumn();q("UPDATE users SET `$pc`=? WHERE user_id=?",[$d,$u['user_id']]);out(['photo'=>$d]);
case 'profile':
 $u=need();$n=clean($in['name']??'');$e=strtolower(clean($in['email']??''));
 if(!$n||!filter_var($e,FILTER_VALIDATE_EMAIL))out(['error'=>'Valid name and email required'],422);
 if(q("SELECT 1 FROM users WHERE email=? AND user_id<>?",[$e,$u['user_id']])->fetch())out(['error'=>'Email already used'],422);
 $dob=$in['dob']??null;if($dob!==null&&$dob!==''&&!dt($dob))out(['error'=>'Enter a valid date of birth'],422);$parts=preg_split('/\s+/',trim($n),2);$first=clean($parts[0]??'',100);$surname=clean($parts[1]??'',100);q("UPDATE users SET first_name=?,surname=?,full_name=?,email=?,phone=?,address=?,date_of_birth=? WHERE user_id=?",[$first,$surname,$n,$e,clean($in['phone']??'',20),clean($in['address']??'',255),$dob?:null,$u['user_id']]);$_SESSION['u']['full_name']=$n;out(['user'=>$_SESSION['u']]);
case 'password':
 $u=need();$r=q("SELECT email,password_hash FROM users WHERE user_id=?",[$u['user_id']])->fetch();if(!password_verify((string)($in['old']??''),$r['password_hash']))out(['error'=>'Current password is wrong'],422);$error=issueOtp($r['email'],'password_change',$u['user_id']);if($error)out(['error'=>$error],503);out(['otp_sent'=>1,'email'=>$r['email']]);
case 'changepassword':
 $u=need();$pw=(string)($in['password']??'');if(strlen($pw)<6)out(['error'=>'New password must be at least 6 characters'],422);$r=q("SELECT email FROM users WHERE user_id=?",[$u['user_id']])->fetch();$check=validateOtp($r['email'],'password_change',$in['code']??'');if(isset($check['error']))out(['error'=>$check['error']],422);$o=$check['row'];if((int)$o['user_id']!==(int)$u['user_id'])out(['error'=>'That code does not match this account.'],422);$pdo->beginTransaction();q("UPDATE users SET password_hash=? WHERE user_id=?",[password_hash($pw,PASSWORD_DEFAULT),$u['user_id']]);q("DELETE FROM email_otps WHERE email=? AND purpose='password_change'",[$r['email']]);$pdo->commit();out(['ok'=>1]);
default: out(['error'=>'Unknown action'],404);
}}catch(PDOException $e){if($pdo instanceof PDO&&$pdo->inTransaction())$pdo->rollBack();$state=(string)$e->getCode();$detail=strtolower($e->getMessage());$msg=match($state){'23000'=>str_contains($detail,'duplicate entry')?'That value is already in use.':'This record is still in use and cannot be removed.','2002','2003','1045'=>'Could not connect to MySQL. Check that the server is running and the MNB_DB_* settings in .env are correct.','42S22','42S02'=>'Database schema is missing a required column or table. Run the SQL update files, then refresh.','HY000'=>'The database rejected this operation. Check that MySQL is running and that the schema updates are applied.',default=>'Database operation failed ('.$state.').'};out(['error'=>$msg],500);}
    }
}
