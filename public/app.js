const $ = s => document.querySelector(s), M = () => $('#main'), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₱' + Number(n).toLocaleString('en-PH'), today = (o = 0) => { const d = new Date(Date.now() + o * 864e5); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) };
const I18N = {
    en: {},
    tl: {
        'Language':'Wika','Dashboard':'Dashboard','Book':'Mag-book','My Bookings':'Aking mga booking','Favorites':'Mga paborito','Payments':'Mga bayad','Reviews':'Mga review','Profile':'Profile','Resort info':'Impormasyon ng resort','Reservations':'Mga reservation','Scan QR':'I-scan ang QR','Inventory':'Imbentaryo','Availability':'Availability','Reports':'Mga ulat','Housekeeping':'Paglilinis','My cleaning tasks':'Aking mga gawain','Payment proofs':'Mga patunay ng bayad','Bookings':'Mga booking','All bookings':'Lahat ng booking','Resort inventory':'Imbentaryo ng resort','Management':'Pamamahala','Users':'Mga user','Payment transactions':'Mga transaksyon','Packages':'Mga package','Reviews & ratings':'Mga review at rating','Activity log':'Talaan ng aktibidad','Settings':'Mga setting',
        'Book a stay':'Mag-book ng pananatili','Check-in':'Check-in','Check-out':'Check-out','Guests':'Bilang ng bisita','Check availability':'Tingnan ang availability','Reserve':'Magpareserba','Booking policy':'Patakaran sa booking','No-refund downpayment':'Hindi mare-refund ang paunang bayad','I agree to the booking and downpayment policy':'Sumasang-ayon ako sa patakaran sa booking at paunang bayad','Continue to payment':'Magpatuloy sa bayad','Downpayment required':'Kailangan ng paunang bayad','Downpayment amount':'Halaga ng paunang bayad','Pay by':'Magbayad bago mag','GCash account':'GCash account','GCash number':'GCash number','Account name':'Pangalan ng account','GCash QR code':'GCash QR code','Upload proof':'Mag-upload ng patunay','Proof image':'Larawan ng patunay','Send for review':'Ipadala para sa pagsusuri','Payment proof sent':'Naipadala ang patunay ng bayad','A downpayment proof is already waiting for review.':'May patunay ng paunang bayad na naghihintay ng pagsusuri.','Payment deadline warning':'Kapag hindi naipasa ang paunang bayad bago ang takdang oras, awtomatikong kakanselahin ang booking.','No refund policy':'Nauunawaan kong hindi mare-refund ang paunang bayad maliban kung kinakailangan ng batas.','Staff':'Staff','Owner':'May-ari','Housekeeper':'Tagapaglinis','Send to':'Ipadala kay','Type a message':'Mag-type ng mensahe','Submit GCash proof':'Ipadala ang GCash proof','Please accept the booking policy to continue.':'Sumang-ayon muna sa patakaran sa booking upang magpatuloy.','Choose a payment proof image first.':'Pumili muna ng larawan ng patunay ng bayad.','Image must be under 3 MB.':'Dapat mas mababa sa 3 MB ang larawan.','Downpayment proof awaiting review':'Naghihintay ng pagsusuri ang patunay ng paunang bayad.','hour':'oras','hours':'oras','Resort settings':'Mga setting ng resort','Resort name':'Pangalan ng resort','Logo image URL':'URL ng logo','Contact number':'Numero ng contact','Contact email':'Email ng contact','Address':'Address','Check-in time':'Oras ng check-in','Check-out time':'Oras ng check-out','Payment methods':'Mga paraan ng pagbabayad','GCash downpayment':'Paunang bayad sa GCash','Downpayment (%)':'Paunang bayad (%)','Deadline after booking (hours)':'Takdang oras pagkatapos mag-book (oras)','GCash account name':'Pangalan ng GCash account','GCash QR image URL':'URL ng larawan ng GCash QR','Save settings':'I-save ang mga setting'
    }
};
const LANGUAGES = {
    en: { label: 'English', locale: 'en-PH', dir: 'ltr' },
    tl: { label: 'Filipino', locale: 'fil-PH', dir: 'ltr' },
    zh: { label: '简体中文', locale: 'zh-CN', dir: 'ltr' },
    ja: { label: '日本語', locale: 'ja-JP', dir: 'ltr' },
    ko: { label: '한국어', locale: 'ko-KR', dir: 'ltr' },
    de: { label: 'Deutsch', locale: 'de-DE', dir: 'ltr' },
    ar: { label: 'العربية', locale: 'ar', dir: 'rtl' }
};
Object.assign(I18N, {
    zh: {
        'Language':'语言','Dashboard':'仪表板','Book':'预订','My Bookings':'我的预订','Favorites':'收藏','Payments':'付款','Reviews':'评价','Profile':'个人资料','Resort info':'度假村信息','Reservations':'预订管理','Scan QR':'扫描二维码','Inventory':'房源','Availability':'可用情况','Reports':'报告','Housekeeping':'客房清洁','My cleaning tasks':'我的清洁任务','Payment proofs':'付款凭证','Bookings':'预订','All bookings':'所有预订','Resort inventory':'度假村房源','Management':'管理','Users':'用户','Payment transactions':'付款交易','Packages':'套餐','Reviews & ratings':'评价与评分','Activity log':'活动日志','Settings':'设置',
        'Book a stay':'预订住宿','Check-in':'入住','Check-out':'退房','Guests':'客人','Check availability':'查看空房','Reserve':'预订','Booking policy':'预订政策','No-refund downpayment':'定金不予退款','I agree to the booking and downpayment policy':'我同意预订和定金政策','Continue to payment':'继续付款','Processing booking':'正在处理预订…','Downpayment required':'需支付定金','Downpayment amount':'定金金额','Pay by':'付款截止时间','GCash account':'GCash账户','GCash number':'GCash号码','Account name':'账户名称','GCash QR code':'GCash二维码','Upload proof':'上传凭证','Proof image':'凭证图片','Submit GCash proof':'提交GCash付款凭证','Payment proof sent':'付款凭证已提交','Payment deadline warning':'请在截止时间前支付定金，否则预订将自动取消。','No refund policy':'除法律要求外，定金不予退款。','Staff':'工作人员','Owner':'店主','Housekeeper':'客房服务','Send to':'发送给','Message department':'消息部门','Type a message':'输入消息','Please accept the booking policy to continue.':'请先同意预订政策。','Choose a payment proof image first.':'请先选择付款凭证图片。','Image must be under 3 MB.':'图片必须小于3 MB。','Resort settings':'度假村设置','hour':'小时','hours':'小时','after booking':'预订后'
    },
    ja: {
        'Language':'言語','Dashboard':'ダッシュボード','Book':'予約','My Bookings':'予約一覧','Favorites':'お気に入り','Payments':'お支払い','Reviews':'レビュー','Profile':'プロフィール','Resort info':'リゾート情報','Reservations':'予約管理','Scan QR':'QRコードをスキャン','Inventory':'施設','Availability':'空室状況','Reports':'レポート','Housekeeping':'客室清掃','My cleaning tasks':'清掃タスク','Payment proofs':'支払い証明','Bookings':'予約','All bookings':'すべての予約','Resort inventory':'リゾート施設','Management':'管理','Users':'ユーザー','Payment transactions':'支払い取引','Packages':'パッケージ','Reviews & ratings':'レビューと評価','Activity log':'操作ログ','Settings':'設定',
        'Book a stay':'宿泊を予約','Check-in':'チェックイン','Check-out':'チェックアウト','Guests':'宿泊人数','Check availability':'空室を確認','Reserve':'予約する','Booking policy':'予約ポリシー','No-refund downpayment':'予約金は返金不可','I agree to the booking and downpayment policy':'予約および予約金のポリシーに同意します','Continue to payment':'支払いへ進む','Processing booking':'予約を処理しています…','Downpayment required':'予約金が必要です','Downpayment amount':'予約金額','Pay by':'支払期限','GCash account':'GCashアカウント','GCash number':'GCash番号','Account name':'口座名義','GCash QR code':'GCash QRコード','Upload proof':'証明をアップロード','Proof image':'証明画像','Submit GCash proof':'GCashの支払い証明を送信','Payment proof sent':'支払い証明を送信しました','Payment deadline warning':'期限までに予約金をお支払いください。期限を過ぎると予約は自動的にキャンセルされます。','No refund policy':'法律で定められている場合を除き、予約金は返金されません。','Staff':'スタッフ','Owner':'オーナー','Housekeeper':'ハウスキーパー','Send to':'送信先','Message department':'メッセージ部門','Type a message':'メッセージを入力','Please accept the booking policy to continue.':'続行するには予約ポリシーに同意してください。','Choose a payment proof image first.':'先に支払い証明の画像を選択してください。','Image must be under 3 MB.':'画像は3 MB未満にしてください。','Resort settings':'リゾート設定','hour':'時間','hours':'時間','after booking':'予約後'
    },
    ko: {
        'Language':'언어','Dashboard':'대시보드','Book':'예약','My Bookings':'내 예약','Favorites':'즐겨찾기','Payments':'결제','Reviews':'후기','Profile':'프로필','Resort info':'리조트 정보','Reservations':'예약 관리','Scan QR':'QR 스캔','Inventory':'객실 관리','Availability':'예약 가능 여부','Reports':'보고서','Housekeeping':'객실 관리','My cleaning tasks':'내 청소 작업','Payment proofs':'결제 증빙','Bookings':'예약','All bookings':'전체 예약','Resort inventory':'리조트 객실','Management':'관리','Users':'사용자','Payment transactions':'결제 내역','Packages':'패키지','Reviews & ratings':'후기 및 평점','Activity log':'활동 기록','Settings':'설정',
        'Book a stay':'숙박 예약','Check-in':'체크인','Check-out':'체크아웃','Guests':'투숙객','Check availability':'예약 가능 여부 확인','Reserve':'예약하기','Booking policy':'예약 정책','No-refund downpayment':'예약금은 환불되지 않습니다','I agree to the booking and downpayment policy':'예약 및 예약금 정책에 동의합니다','Continue to payment':'결제로 계속','Processing booking':'예약 처리 중…','Downpayment required':'예약금 필요','Downpayment amount':'예약금 금액','Pay by':'결제 기한','GCash account':'GCash 계정','GCash number':'GCash 번호','Account name':'계좌 이름','GCash QR code':'GCash QR 코드','Upload proof':'증빙 업로드','Proof image':'증빙 이미지','Submit GCash proof':'GCash 결제 증빙 제출','Payment proof sent':'결제 증빙이 전송되었습니다','Payment deadline warning':'기한 내에 예약금을 결제해 주세요. 기한이 지나면 예약이 자동 취소됩니다.','No refund policy':'법률에 따른 경우를 제외하고 예약금은 환불되지 않습니다.','Staff':'직원','Owner':'소유자','Housekeeper':'하우스키퍼','Send to':'받는 사람','Message department':'메시지 부서','Type a message':'메시지를 입력하세요','Please accept the booking policy to continue.':'계속하려면 예약 정책에 동의해 주세요.','Choose a payment proof image first.':'먼저 결제 증빙 이미지를 선택해 주세요.','Image must be under 3 MB.':'이미지는 3 MB 미만이어야 합니다.','Resort settings':'리조트 설정','hour':'시간','hours':'시간','after booking':'예약 후'
    },
    de: {
        'Language':'Sprache','Dashboard':'Übersicht','Book':'Buchen','My Bookings':'Meine Buchungen','Favorites':'Favoriten','Payments':'Zahlungen','Reviews':'Bewertungen','Profile':'Profil','Resort info':'Resort-Informationen','Reservations':'Reservierungen','Scan QR':'QR scannen','Inventory':'Unterkünfte','Availability':'Verfügbarkeit','Reports':'Berichte','Housekeeping':'Zimmerpflege','My cleaning tasks':'Meine Reinigungsaufgaben','Payment proofs':'Zahlungsbelege','Bookings':'Buchungen','All bookings':'Alle Buchungen','Resort inventory':'Resort-Unterkünfte','Management':'Verwaltung','Users':'Benutzer','Payment transactions':'Zahlungsvorgänge','Packages':'Pakete','Reviews & ratings':'Bewertungen','Activity log':'Aktivitätsprotokoll','Settings':'Einstellungen',
        'Book a stay':'Aufenthalt buchen','Check-in':'Anreise','Check-out':'Abreise','Guests':'Gäste','Check availability':'Verfügbarkeit prüfen','Reserve':'Reservieren','Booking policy':'Buchungsbedingungen','No-refund downpayment':'Die Anzahlung ist nicht erstattungsfähig','I agree to the booking and downpayment policy':'Ich stimme den Buchungs- und Anzahlungsbedingungen zu','Continue to payment':'Weiter zur Zahlung','Processing booking':'Buchung wird verarbeitet…','Downpayment required':'Anzahlung erforderlich','Downpayment amount':'Anzahlungsbetrag','Pay by':'Zahlbar bis','GCash account':'GCash-Konto','GCash number':'GCash-Nummer','Account name':'Kontoinhaber','GCash QR code':'GCash-QR-Code','Upload proof':'Beleg hochladen','Proof image':'Belegbild','Submit GCash proof':'GCash-Zahlungsbeleg senden','Payment proof sent':'Zahlungsbeleg gesendet','Payment deadline warning':'Bitte zahlen Sie die Anzahlung fristgerecht. Andernfalls wird die Buchung automatisch storniert.','No refund policy':'Außer soweit gesetzlich vorgeschrieben, wird die Anzahlung nicht erstattet.','Staff':'Personal','Owner':'Eigentümer','Housekeeper':'Reinigungskraft','Send to':'Senden an','Message department':'Nachrichtenbereich','Type a message':'Nachricht eingeben','Please accept the booking policy to continue.':'Bitte stimmen Sie den Buchungsbedingungen zu, um fortzufahren.','Choose a payment proof image first.':'Bitte wählen Sie zuerst ein Zahlungsbelegbild aus.','Image must be under 3 MB.':'Das Bild muss kleiner als 3 MB sein.','Resort settings':'Resort-Einstellungen','hour':'Stunde','hours':'Stunden','after booking':'nach der Buchung'
    },
    ar: {
        'Language':'اللغة','Dashboard':'لوحة التحكم','Book':'احجز','My Bookings':'حجوزاتي','Favorites':'المفضلة','Payments':'المدفوعات','Reviews':'التقييمات','Profile':'الملف الشخصي','Resort info':'معلومات المنتجع','Reservations':'الحجوزات','Scan QR':'مسح رمز QR','Inventory':'الغرف','Availability':'التوفر','Reports':'التقارير','Housekeeping':'التدبير المنزلي','My cleaning tasks':'مهام التنظيف','Payment proofs':'إثباتات الدفع','Bookings':'الحجوزات','All bookings':'كل الحجوزات','Resort inventory':'غرف المنتجع','Management':'الإدارة','Users':'المستخدمون','Payment transactions':'معاملات الدفع','Packages':'الباقات','Reviews & ratings':'التقييمات والآراء','Activity log':'سجل النشاط','Settings':'الإعدادات',
        'Book a stay':'احجز إقامة','Check-in':'تسجيل الوصول','Check-out':'تسجيل المغادرة','Guests':'الضيوف','Check availability':'تحقق من التوفر','Reserve':'احجز','Booking policy':'سياسة الحجز','No-refund downpayment':'العربون غير قابل للاسترداد','I agree to the booking and downpayment policy':'أوافق على سياسة الحجز والعربون','Continue to payment':'المتابعة إلى الدفع','Processing booking':'جارٍ معالجة الحجز…','Downpayment required':'العربون مطلوب','Downpayment amount':'مبلغ العربون','Pay by':'موعد الدفع النهائي','GCash account':'حساب GCash','GCash number':'رقم GCash','Account name':'اسم الحساب','GCash QR code':'رمز GCash QR','Upload proof':'تحميل الإثبات','Proof image':'صورة الإثبات','Submit GCash proof':'إرسال إثبات دفع GCash','Payment proof sent':'تم إرسال إثبات الدفع','Payment deadline warning':'يرجى دفع العربون قبل الموعد النهائي، وإلا فسيتم إلغاء الحجز تلقائيًا.','No refund policy':'العربون غير قابل للاسترداد إلا إذا أوجب القانون خلاف ذلك.','Staff':'الموظفون','Owner':'المالك','Housekeeper':'عامل النظافة','Send to':'إرسال إلى','Message department':'قسم الرسائل','Type a message':'اكتب رسالة','Please accept the booking policy to continue.':'يرجى الموافقة على سياسة الحجز للمتابعة.','Choose a payment proof image first.':'يرجى اختيار صورة إثبات الدفع أولاً.','Image must be under 3 MB.':'يجب أن يكون حجم الصورة أقل من 3 ميغابايت.','Resort settings':'إعدادات المنتجع','hour':'ساعة','hours':'ساعات','after booking':'بعد الحجز'
    }
});
Object.assign(I18N.tl, {
    'Message department':'Uri ng mensahe',
    'Processing booking':'Pinoproseso ang booking…',
    'after booking':'pagkatapos mag-book'
});
const tr = text => text;
/* ICONS: edit or replace any path here (24x24 stroke icons) */
const IC = { home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', bed: 'M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6', ticket: 'M3 9a2 2 0 0 0 0 6v3h18v-3a2 2 0 0 1 0-6V6H3zM14 6v12', chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z', list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01', scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16', rooms: 'M3 21h18M12 21V10M4 10a8 8 0 0 1 16 0z', broom: 'm3 21 6-6m0 0 5-5m-5 5 2 2m3-7 7-7m-5 5 2 2M4 13l7 7M3 21h8', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2', users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8', user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4', heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z', card: 'M3 5h18v14H3zM3 10h18M7 15h3', star: 'm12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z', info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 11v6M12 7h.01', moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z', sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4', out: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9', send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z', back: 'M15 18l-6-6 6-6', check: 'M20 6L9 17l-5-5', clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 6v6l4 2' };
const ic = n => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n]}"/></svg>`;
let U = null, UN = 0, NN = 0, CH = null, CUR = 'home', PAGE_ARG = null, poll, live, badgeTimer, clockTimer, liveBusy = false, availabilityBusy = false, messagePollBusy = false, messageThreadsBusy = false, messageRequests = new Set(), messageCursors = Object.create(null), messageReadCursors = Object.create(null), messageRenderKey = '', messageLastDay = '', sc, ROOMS = [], RR = [], RS = {}, mode = 0, PH = null, TS = '', QR_BUSY = false, ROOM_ARCH = 0, MSG_ARCH = 0, MESSAGE_CHANNEL = 'Staff', SIDE_COLLAPSED = localStorage.getItem('mnbSideCollapsed') === '1', MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const NAV = {
    Guest: [['home', 'home', 'Dashboard'], ['book', 'bed', 'Book'], ['mine', 'ticket', 'My Bookings'], ['favs', 'heart', 'Favorites'], ['payments', 'card', 'Payments'], ['reviews', 'star', 'Reviews'], ['profile', 'user', 'Profile'], ['info', 'info', 'Resort info']],
    Staff: [['home', 'home', 'Dashboard'], ['res', 'list', 'Reservations'], ['paymentsAdmin', 'card', 'Payment proofs'], ['scan', 'scan', 'Scan QR'], ['rooms', 'rooms', 'Inventory'], ['availability', 'clock', 'Availability'], ['rep', 'chart', 'Reports']]
};
NAV.Housekeeping = [['home', 'home', 'Dashboard'], ['housekeepingTasks', 'list', 'My cleaning tasks']];
NAV.Admin = [['home', 'home', 'Dashboard'], ['group', '', 'Bookings'], ['res', 'list', 'All bookings'], ['scan', 'scan', 'Scan QR'], ['group', '', 'Resort inventory'], ['rooms', 'rooms', 'Inventory'], ['availability', 'clock', 'Availability'], ['housekeeping', 'broom', 'Housekeeping'], ['group', '', 'Management'], ['users', 'users', 'Users'], ['paymentsAdmin', 'card', 'Payment transactions'], ['packages', 'ticket', 'Packages'], ['reviewsAdmin', 'star', 'Reviews & ratings'], ['rep', 'chart', 'Reports'], ['settings', 'info', 'Settings'], ['activity', 'list', 'Activity log']];
async function api(a, d, qs = '') {
    const token = document.querySelector('meta[name="csrf-token"]')?.content, controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    let r, raw;
    try {
        r = await fetch('api?a=' + a + qs, { ...(d ? { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token || '' }, body: JSON.stringify(d) } : {}), signal: controller.signal });
        raw = await r.text();
    } catch (e) {
        if (e.name === 'AbortError') throw new Error('This request is taking too long. Check your connection and try again.');
        if (!navigator.onLine) throw new Error('You appear to be offline. Check your internet connection and try again.');
        throw new Error('Unable to reach the server. Check your connection and try again.');
    } finally {
        clearTimeout(timeout);
    }
    let j;
    try { j = JSON.parse(raw) } catch (e) { console.error('Non-JSON API response:', raw); throw new Error('The server returned an invalid response. Check the PHP error log.') }
    if (j.error) throw new Error(j.error);
    if (!r.ok) throw new Error('Request failed (' + r.status + ')');
    return j;
}

function saveCookieChoice() { try { localStorage.setItem('mnbCookieChoice', 'essential') } catch (e) {} const banner = document.querySelector('#cookie-banner'); if (banner) banner.hidden = true }
document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('#cookie-banner');
    let choice = '';
    try { choice = localStorage.getItem('mnbCookieChoice') || '' } catch (e) {}
    if (banner && !choice) banner.hidden = false;
    document.querySelector('#cookie-essential')?.addEventListener('click', saveCookieChoice);
    document.querySelector('#cookie-settings')?.addEventListener('click', () => {
        if (banner) {
            banner.hidden = false;
            document.querySelector('#cookie-essential')?.focus();
        }
    });

    initLandingMotion();
    const navLinks = document.querySelectorAll('#landing-nav-links a');
    navLinks.forEach(link => link.addEventListener('click', () => {
        navLinks.forEach(item => {
            item.classList.remove('is-current');
            item.removeAttribute('aria-current');
        });
        link.classList.add('is-current');
        link.setAttribute('aria-current', 'location');
        positionLandingNavIndicator();
        requestAnimationFrame(positionLandingNavIndicator);
        closeLandingMenu();
    }));
    positionLandingNavIndicator();
    updateLandingNavActive();
    window.addEventListener('scroll', scheduleLandingNavUpdate, { passive: true });
    window.addEventListener('resize', () => { positionLandingNavIndicator(); scheduleLandingNavUpdate() });
});
let landingNavUpdateQueued = false;
function scheduleLandingNavUpdate() {
    if (landingNavUpdateQueued) return;
    landingNavUpdateQueued = true;
    requestAnimationFrame(() => { landingNavUpdateQueued = false; updateLandingNavActive() });
}
function updateLandingNavActive() {
    const landing = $('#landing'), nav = $('#landing-nav-links');
    if (!landing || landing.classList.contains('hidden') || !nav) return;
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    if (!links.length) return;
    // Match the section activation line to the anchors' scroll-margin offset.
    const marker = (nav.getBoundingClientRect().bottom || 70) + 112;
    let active = links[0];
    for (const link of links) {
        const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (section && section.getBoundingClientRect().top <= marker) active = link;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = links[links.length - 1];
    if (!active.classList.contains('is-current')) {
        links.forEach(link => {
            const selected = link === active;
            link.classList.toggle('is-current', selected);
            if (selected) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
        positionLandingNavIndicator();
    }
}
function positionLandingNavIndicator() {
    const nav = document.querySelector('#landing-nav-links');
    const indicator = nav?.querySelector('.landing-nav-indicator');
    const activeLink = nav?.querySelector('a.is-current');
    if (!nav || !indicator || !activeLink) return;

    const navBounds = nav.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();
    indicator.style.width = `${linkBounds.width}px`;
    indicator.style.transform = `translateX(${linkBounds.left - navBounds.left - nav.clientLeft}px)`;
}
function toast(m, bad) { const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 3200) }
const T = async f => { try { return await f() } catch (e) { toast(e.message, 1) } };
function buttonLoading(button, label) {
    if (!button || button.disabled) return () => {};
    const original = button.innerHTML;
    button.disabled = true;
    button.classList.add('is-loading');
    button.setAttribute('aria-busy', 'true');
    button.innerHTML = `<span class="button-spinner" aria-hidden="true"></span>${esc(label)}`;
    return () => {
        if (!button.isConnected) return;
        button.disabled = false;
        button.classList.remove('is-loading');
        button.removeAttribute('aria-busy');
        button.innerHTML = original;
    };
}
function modal(h, showClose = true) { const m = document.createElement('div'); m.className = 'modal' + (/Confirm check-(in|out)/i.test(h) ? ' checkin-modal' : ''); m.onclick = e => e.target == m && m.remove(); m.innerHTML = `<div class="n pad mbox${showClose ? ' has-modal-close' : ''}">${h}${showClose?'<button type="button" class="modal-close" aria-label="Close dialog" title="Close" onclick="this.closest(\'.modal\').remove()">×</button>':''}</div>`; document.body.append(m); return m }
const dark = () => document.documentElement.dataset.theme == 'dark';
function theme() { const t = dark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.mnbTheme = t } catch (e) { } $('#tb').innerHTML = ic(dark() ? 'sun' : 'moon') }
let AUTH_REGISTER_STEP='start',AUTH_REGISTER_EMAIL='',AUTH_RESET_EMAIL='',AUTH_OTP_SECONDS=0,AUTH_OTP_TICK=null,AUTH_OTP_RESENDING=false;
function scrollLandingCards(direction){const rail=$('#landing-destinations'),card=rail?.querySelector('.landing-destination-card');if(rail&&card)rail.scrollBy({left:direction*(card.getBoundingClientRect().width+12),behavior:'smooth'})}
function toggleLandingMenu(button){const nav=$('#landing-nav-links'),open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');nav?.classList.toggle('is-open',open)}
function closeLandingMenu(){const nav=$('#landing-nav-links'),button=$('.landing-menu-toggle');nav?.classList.remove('is-open');button?.setAttribute('aria-expanded','false');button?.setAttribute('aria-label','Open navigation menu')}
function initLandingMotion(){const items=document.querySelectorAll('#landing .landing-reveal');if(!items.length)return;if(!('IntersectionObserver'in window)){items.forEach(item=>item.classList.add('is-visible'));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});items.forEach(item=>observer.observe(item))}
function openLandingPhoto(src,title){const overlay=document.createElement('div');overlay.className='landing-photo-viewer';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',title+' photo');overlay.innerHTML='<button class="landing-photo-close" type="button" aria-label="Close photo">×</button><figure><img><figcaption></figcaption></figure>';const img=overlay.querySelector('img');img.src=src;img.alt=title;overlay.querySelector('figcaption').textContent=title;overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.closest('.landing-photo-close'))overlay.remove()});overlay.addEventListener('keydown',e=>{if(e.key==='Escape')overlay.remove()});document.body.append(overlay);overlay.querySelector('.landing-photo-close').focus()}
function openAuth(register=false){const landing=$('#landing'),auth=$('#auth');if(!auth)return;if(landing)landing.classList.add('hidden');auth.classList.remove('hidden');tab(register?1:0);window.scrollTo(0,0)}
function closeAuth(){const auth=$('#auth'),landing=$('#landing');if(auth)auth.classList.add('hidden');if(landing)landing.classList.remove('hidden');window.scrollTo(0,0)}
function clearAuthError(){ const error=$('#authError'); if(error){error.textContent='';error.classList.add('hidden')} }
function showAuthError(message){ const error=$('#authError'); if(error){error.textContent=message||'Unable to continue. Please check your details and try again.';error.classList.remove('hidden')} }
function togglePasswordVisibility(){
    const password=$('#pw'),button=$('#pwToggle');
    if(!password||!button)return;
    const visible=password.type==='password';
    password.type=visible?'text':'password';
    button.setAttribute('aria-label',visible?'Hide password':'Show password');
    button.setAttribute('aria-pressed',String(visible));
    button.innerHTML='<svg class="password-eye-open" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><svg class="password-eye-closed" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a15.7 15.7 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 3-.4"/></svg>';
    button.classList.toggle('is-visible',visible);
}
function syncOtpBoxes(){
    const boxes=[...document.querySelectorAll('.otp-box')]; const value = boxes.map(b => b.value).join('');
    const hidden = $('#authOtp'); if (hidden) hidden.value = value;
    if (boxes.length) {
        const next = boxes.findIndex(b => !b.value);
        if (next >= 0) boxes[next].focus();
    }
}
function stopOtpTimer(){ if(AUTH_OTP_TICK){ clearInterval(AUTH_OTP_TICK); AUTH_OTP_TICK=null } }
function updateOtpTimer(){ const timer=$('#authOtpTimer'); const resend=$('#registerResend'); const resendLink=$('#otpResendButton'); const remaining=Math.max(0,AUTH_OTP_SECONDS); const m=String(Math.floor(remaining/60)).padStart(2,'0'); const s=String(remaining%60).padStart(2,'0'); if(timer){ timer.textContent = `${m}:${s}`; timer.classList.toggle('hidden', remaining <= 0); } if(resend){ resend.disabled = AUTH_OTP_RESENDING; resend.textContent = 'Resend verification code'; resend.classList.toggle('hidden', remaining <= 0 && AUTH_REGISTER_STEP !== 'verify'); } if(resendLink){ resendLink.disabled = AUTH_REGISTER_STEP !== 'verify' || AUTH_OTP_RESENDING; } const otpText=$('#otpExpiresText'); if (otpText) otpText.textContent = `${m}:${s}`; }
function startOtpTimer(seconds=180){ stopOtpTimer(); AUTH_OTP_SECONDS=seconds; updateOtpTimer(); AUTH_OTP_TICK=setInterval(()=>{ AUTH_OTP_SECONDS=Math.max(0,AUTH_OTP_SECONDS-1); updateOtpTimer(); if(AUTH_OTP_SECONDS<=0){ stopOtpTimer(); } },1000); }
function clearRegistrationFields(){['#ruser','#rfirst','#rsurname','#rph'].forEach(selector=>{const input=$(selector);if(input)input.value=''})}
function registrationPayload(){return {username:$('#ruser').value.trim(),first_name:$('#rfirst').value.trim(),surname:$('#rsurname').value.trim(),phone:$('#rph').value,email:$('#em').value,password:$('#pw').value,guardian_confirmed:true}}
function returnToAuthUi(){ AUTH_REGISTER_STEP='start'; AUTH_REGISTER_EMAIL=''; stopOtpTimer(); const auth = $('#auth'); if (auth) auth.classList.remove('otp-mode'); const otpPanel = $('#otpPanel'); if (otpPanel) otpPanel.classList.add('hidden'); const authHint = $('#authOtpHint'); if (authHint) authHint.classList.add('hidden'); const authOtp = $('#authOtp'); if (authOtp) { authOtp.classList.add('hidden'); authOtp.value=''; } const resend = $('#registerResend'); if (resend) { resend.classList.add('hidden'); resend.disabled=false; } const timer = $('#authOtpTimer'); if (timer) timer.classList.add('hidden'); const em = $('#em'); if (em) em.disabled=false; const pw = $('#pw'); if (pw) pw.classList.remove('hidden'); const ab = $('#ab'); if (ab) ab.textContent = mode ? 'Create account' : 'Log in'; const fr = $('#fr'); if (fr) fr.classList.toggle('hidden', !mode); $('#em').value=''; $('#pw').value=''; clearRegistrationFields(); const boxes=[...document.querySelectorAll('.otp-box')]; boxes.forEach(b => { b.value=''; }); }
function tab(i) { clearAuthError(); mode = i; const title=$('#authTitle'), subtitle=$('#authSubtitle'); if(title) title.textContent=i?'Create your account':'Welcome back'; if(subtitle) subtitle.textContent=i?'Join us and start planning your stay.':'Log in to plan your next escape.'; AUTH_REGISTER_STEP='start'; AUTH_REGISTER_EMAIL=''; stopOtpTimer(); const auth = $('#auth'); if (auth) auth.classList.remove('otp-mode'); const otpPanel = $('#otpPanel'); if (otpPanel) otpPanel.classList.add('hidden'); const fr = $('#fr'); if (fr) fr.classList.toggle('hidden', !i); const tl = $('#tl'); if (tl) tl.classList.toggle('on', !i); const tr = $('#tr'); if (tr) tr.classList.toggle('on', !!i); const ab = $('#ab'); if (ab) ab.textContent = i ? 'Create account' : 'Log in'; const forgotBtn = $('#forgotBtn'); if (forgotBtn) forgotBtn.classList.toggle('hidden',!!i); const googleButton = $('#googleLogin'); if (googleButton) googleButton.classList.toggle('hidden',!!i); const resend = $('#registerResend'); if (resend) resend.classList.add('hidden'); const authHint = $('#authOtpHint'); if (authHint) authHint.classList.add('hidden'); const authOtp = $('#authOtp'); if (authOtp) { authOtp.classList.add('hidden'); authOtp.value=''; authOtp.disabled=false; } const em = $('#em'); if (em) em.disabled=false; const pw = $('#pw'); if (pw) pw.classList.remove('hidden'); const timer = $('#authOtpTimer'); if (timer) timer.classList.add('hidden'); if (fr) fr.classList.toggle('hidden',!i); if (!i) clearRegistrationFields(); }
function showRegisterOtpStep(){ AUTH_REGISTER_STEP='verify'; const auth = $('#auth'); if (auth) auth.classList.add('otp-mode'); const otpPanel = $('#otpPanel'); if (otpPanel) otpPanel.classList.remove('hidden'); const authHint = $('#authOtpHint'); if (authHint) { authHint.textContent='We sent a 6-digit code to ' + AUTH_REGISTER_EMAIL + '.'; authHint.classList.remove('hidden'); } const emailText = $('#otpEmailText'); if (emailText) emailText.textContent = AUTH_REGISTER_EMAIL; const authOtp = $('#authOtp'); if (authOtp) authOtp.classList.remove('hidden'); const resend = $('#registerResend'); if (resend) resend.classList.remove('hidden'); if (authOtp) authOtp.focus(); const ab = $('#ab'); if (ab) ab.textContent='Verify code'; startOtpTimer(180); syncOtpBoxes(); }
async function authGo() {
    const button=AUTH_REGISTER_STEP==='verify' ? $('#otpVerifyButton') : $('#ab');
    const originalText=button ? button.innerHTML : '';
    if(button){
        button.disabled=true;
        button.classList.add('is-loading');
        button.setAttribute('aria-busy','true');
        button.textContent=AUTH_REGISTER_STEP==='verify' ? 'Verifying account...' : (mode ? 'Creating account...' : 'Signing in...');
    }
    clearAuthError();
    try {
        if(!mode){
            await api('login',{email:$('#em').value,password:$('#pw').value});
            await boot();
            showSignInSuccess();
            return;
        }
        if(AUTH_REGISTER_STEP==='start'){
            if(!$('#guardianConsent').checked){
                showAuthError('Please confirm the age and policy acknowledgement to continue.');
                return;
            }
            const r=await api('register',registrationPayload());
            AUTH_REGISTER_EMAIL=r.email;
            showRegisterOtpStep();
            toast('Verification code sent to your email');
            return;
        }
        syncOtpBoxes();
        await api('verifyregister',{email:AUTH_REGISTER_EMAIL,code:$('#authOtp').value});
        returnToAuthUi();
        stopOtpTimer();
        await boot();
        showSignInSuccess();
        return;
    } catch (error) {
        showAuthError(error.message);
    } finally {
        if(button){
            button.disabled=false;
            button.classList.remove('is-loading');
            button.removeAttribute('aria-busy');
            button.innerHTML=originalText;
        }
    }
}
async function resendRegisterOtp(){if(AUTH_REGISTER_STEP!=='verify'||AUTH_OTP_RESENDING)return;AUTH_OTP_RESENDING=true;updateOtpTimer();try{await T(async()=>{const r=await api('register',{...registrationPayload(),email:AUTH_REGISTER_EMAIL});AUTH_REGISTER_EMAIL=r.email;showRegisterOtpStep();toast('A new verification code was sent')})}finally{AUTH_OTP_RESENDING=false;updateOtpTimer()}}

function bindOtpInputEvents(){
    const boxes=[...document.querySelectorAll('.otp-box')];
    boxes.forEach((box,index)=>{
        box.addEventListener('input', (e)=>{
            const value = e.target.value.replace(/\D/g,'').slice(-1);
            e.target.value = value;
            if (value && index < boxes.length - 1) boxes[index + 1].focus();
            syncOtpBoxes();
        });
        box.addEventListener('keydown', (e)=>{
            if (e.key === 'Backspace' && !box.value && index > 0) {
                boxes[index - 1].focus();
                boxes[index - 1].value = '';
                syncOtpBoxes();
            }
            if (e.key === 'ArrowLeft' && index > 0) boxes[index - 1].focus();
            if (e.key === 'ArrowRight' && index < boxes.length - 1) boxes[index + 1].focus();
            if (e.key === 'Enter') authGo();
        });
        box.addEventListener('paste', (e)=>{
            const text=(e.clipboardData||window.clipboardData).getData('text');
            const digits = text.replace(/\D/g,'').slice(0,6);
            if (!digits) return;
            e.preventDefault();
            digits.split('').forEach((d, i) => { if (boxes[i]) boxes[i].value = d; });
            boxes[Math.min(digits.length, boxes.length - 1)].focus();
            syncOtpBoxes();
        });
    });
}

document.addEventListener('DOMContentLoaded', bindOtpInputEvents);
function forgotPassword(){const m=modal('<h3>Reset password</h3><p>Enter the email address on your account.</p><input id="resetEmail" type="email" placeholder="Email" value="'+esc($('#em').value)+'"><button class="btn" onclick="requestResetCode()">Send reset code</button>');m.querySelector('.mbox').style.maxWidth='440px'}
async function requestResetCode(){await T(async()=>{const email=$('#resetEmail').value.trim();await api('resetotp',{email});AUTH_RESET_EMAIL=email;const box=document.querySelector('.modal .mbox');box.innerHTML='<h3>Check your email</h3><p>If this email is registered, a password reset code has been sent. The code expires in 10 minutes.</p><input id="resetCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit code"><input id="resetNewPassword" type="password" placeholder="New password (6+ characters)"><button class="btn" onclick="finishResetPassword()">Update password</button><button class="btn ghost sm" onclick="this.closest(\'.modal\').remove()">Close</button>'})}
async function finishResetPassword(){await T(async()=>{await api('resetpassword',{email:AUTH_RESET_EMAIL,code:$('#resetCode').value,password:$('#resetNewPassword').value});document.querySelector('.modal')?.remove();toast('Password changed. You can log in now.')})}
async function logout() {
    let dialog;
    dialog = accountDialog({
        kind: 'warning',
        title: 'Sign out of MNB Resort?',
        message: 'You can sign back in any time.',
        actions: [
            { label: 'Not now', onClick: () => dialog.remove() },
            { label: 'Sign out', primary: true, onClick: () => finishLogout(dialog) }
        ]
    });
}
async function finishLogout(dialog) {
    const buttons = [...dialog.querySelectorAll('button')];
    buttons.forEach(button => { button.disabled = true });
    const signOutButton = buttons.find(button => button.dataset.primary === 'true');
    if (signOutButton) signOutButton.textContent = 'Signing out...';
    try {
        await api('logout', {});
        sessionStorage.setItem('mnbSignedOut', '1');
        location.reload();
    } catch (error) {
        let errorMessage = dialog.querySelector('.account-dialog-error');
        if (!errorMessage) {
            errorMessage = document.createElement('p');
            errorMessage.className = 'account-dialog-error';
            dialog.querySelector('.account-dialog-card').insertBefore(errorMessage, dialog.querySelector('.account-dialog-actions'));
        }
        errorMessage.textContent = error.message || 'Could not sign out. Please try again.';
        buttons.forEach(button => { button.disabled = false });
        if (signOutButton) signOutButton.textContent = 'Sign out';
    }
}
function accountDialog({ kind = 'success', title, message, detail = '', actions = [] }) {
    const overlay = document.createElement('div');
    overlay.className = 'account-dialog-backdrop';
    overlay.setAttribute('role', 'presentation');
    const card = document.createElement('section');
    card.className = 'account-dialog-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'account-dialog-title');
    card.setAttribute('aria-describedby', 'account-dialog-message');
    const icon = document.createElement('div');
    icon.className = `account-dialog-icon ${kind}`;
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = kind === 'warning'
        ? '<svg viewBox="0 0 48 48" fill="none"><path d="M24 13v15" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="34" r="1.8" fill="currentColor"/></svg>'
        : '<svg viewBox="0 0 48 48" fill="none"><path d="m13 24 8 8 15-16" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const heading = document.createElement('h2');
    heading.className = 'account-dialog-title';
    heading.id = 'account-dialog-title';
    heading.textContent = title;
    const copy = document.createElement('p');
    copy.className = 'account-dialog-message';
    copy.id = 'account-dialog-message';
    copy.textContent = message;
    card.append(icon, heading, copy);
    if (detail) {
        const detailText = document.createElement('p');
        detailText.className = 'account-dialog-detail';
        detailText.textContent = detail;
        card.append(detailText);
    }
    const actionRow = document.createElement('div');
    actionRow.className = 'account-dialog-actions';
    actions.forEach(action => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `account-dialog-button${action.primary ? ' primary' : ''}`;
        button.dataset.primary = String(!!action.primary);
        button.textContent = action.label;
        button.addEventListener('click', action.onClick);
        actionRow.append(button);
    });
    card.append(actionRow);
    overlay.append(card);
    overlay.addEventListener('click', event => {
        if (event.target === overlay) overlay.remove();
    });
    overlay.addEventListener('keydown', event => {
        if (event.key === 'Escape') overlay.remove();
    });
    document.body.append(overlay);
    actionRow.querySelector('button')?.focus();
    return overlay;
}
function showSignInSuccess(name = U?.full_name, email = '') {
    const firstName = String(name || '').trim().split(/\s+/)[0];
    accountDialog({
        kind: 'success',
        title: firstName ? `Welcome, ${firstName}!` : 'Signed in',
        message: email ? 'You are signed in with Google as' : 'You are now signed in to MNB Resort.',
        detail: email,
        actions: [{ label: 'Continue', primary: true, onClick: event => event.currentTarget.closest('.account-dialog-backdrop').remove() }]
    });
}
async function badge() { try { const r = await api('me'); if (!r.user) return; if (r.unread > UN && CUR != 'msg') toast('💬 New message'); UN = r.unread; NN = r.notif_unread || 0; document.querySelectorAll('.mbd').forEach(e => { e.textContent = UN; e.style.display = UN ? '' : 'none' }); const chatUnread=$('#chatWidgetUnread'); if(chatUnread){chatUnread.hidden=!UN;chatUnread.textContent=UN||''} const b = $('#nb'); if (b) b.innerHTML = ic('bell') + (NN ? `<em>${NN}</em>` : '') } catch (e) { console.error('Badge refresh failed:', e) } }
function scheduleBadge(delay = 5000) { clearTimeout(badgeTimer); if (!U || document.hidden) return; badgeTimer = setTimeout(async () => { await badge(); scheduleBadge() }, delay) }
let notificationPopoverBusy = false;
async function toggleNotificationPopover(force) {
    const pop = $('#notificationPopover'), button = $('#nb');
    if (!pop || !button) return;
    const open = force === undefined ? pop.hidden : force;
    pop.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (!open) return;
    if (notificationPopoverBusy) return;
    notificationPopoverBusy = true;
    pop.innerHTML = `<header><b>Notifications</b><button type="button" onclick="toggleNotificationPopover(false)" aria-label="Close notifications">×</button></header><div class="notification-popover-list"><p class="notification-popover-state" role="status"><span class="page-spinner" aria-hidden="true"></span>Loading notifications…</p></div>`;
    try {
        const ns = await api('notifications');
        pop.innerHTML = `<header><b>Notifications</b><button type="button" onclick="toggleNotificationPopover(false)" aria-label="Close notifications">×</button></header><div class="notification-popover-list">${ns.slice(0,6).map(n => {
            const icon = n.notification_type === 'payment' ? 'card' : n.notification_type === 'reminder' ? 'clock' : n.notification_type === 'booking' ? 'ticket' : 'send';
            return `<article><span class="notification-popover-item-icon">${ic(icon)}</span><b>${esc(n.title)}</b><p>${esc(n.message)}</p><small>${n.created_at.slice(0,16)}</small></article>`;
        }).join('') || '<p class="mut" style="padding:18px">You are all caught up.</p>'}</div><button class="notification-popover-view" type="button" onclick="toggleNotificationPopover(false);go('notifications')">View all notifications →</button>`;
        api('readnotifications').then(() => {
            NN = 0;
            button.innerHTML = ic('bell');
        }).catch(error => console.error('Could not mark notifications as read:', error));
    } catch (error) {
        pop.innerHTML = `<header><b>Notifications</b><button type="button" onclick="toggleNotificationPopover(false)" aria-label="Close notifications">×</button></header><div class="notification-popover-list"><p class="notification-popover-state notification-popover-error" role="alert">${esc(error.message)}</p></div><button class="notification-popover-view" type="button" onclick="toggleNotificationPopover(true)">Try again</button>`;
    } finally {
        notificationPopoverBusy = false;
    }
}
document.addEventListener('click', event => {
    const pop = $('#notificationPopover'), button = $('#nb');
    if (pop && button && !pop.hidden && !pop.contains(event.target) && !button.contains(event.target)) toggleNotificationPopover(false);
});

let chatWidgetCurrent = null, chatWidgetPoll = null, chatWidgetChannel = 'Staff';
function toggleChatWidget(force) {
    const panel = $('#chatWidgetPanel');
    if (!panel) return;
    const open = force === undefined ? panel.hidden : force;
    panel.hidden = !open;
    $('#chatWidget')?.classList.toggle('open', open);
    if (open) openChatWidget();
    else clearInterval(chatWidgetPoll);
}
function toggleChatWidgetExpanded() {
    const widget = $('#chatWidget');
    const expanded = widget?.classList.toggle('expanded') || false;
    $('#chatWidgetPanel')?.classList.toggle('expanded', expanded);
}
async function openChatWidget() {
    const guest = U.user_role === 'Guest';
    const panel = $('#chatWidgetPanel'), sidebar = $('#chatWidgetSidebar');
    panel?.classList.toggle('admin-chat', U.user_role === 'Admin');
    panel?.classList.toggle('has-threads', !guest);
    if (sidebar) sidebar.hidden = guest;
    if (guest) {
        const wrap=$('#chatWidgetGuestChannelWrap'), select=$('#chatWidgetChannel');
        chatWidgetChannel='Staff'; if(wrap){wrap.hidden=false;select.innerHTML=messageChannelOptions(chatWidgetChannel);select.value=chatWidgetChannel}
        chatWidgetCurrent = U.user_id;
        $('#chatWidgetTitle').textContent = `${tr('Staff')} · MNB Resort`;
        $('#chatWidgetThreads').innerHTML = '';
        await loadChatWidgetMessages();
    } else {
        const guestWrap=$('#chatWidgetGuestChannelWrap'), channelWrap=$('#chatWidgetChannelWrap');
        chatWidgetChannel=MESSAGE_CHANNEL;
        if(guestWrap)guestWrap.hidden=true;
        if(channelWrap){channelWrap.hidden=U.user_role!=='Admin';channelWrap.innerHTML=U.user_role==='Admin'?messageChannelTabs(MESSAGE_CHANNEL,true):''}
        const threads = await api('threads', null, '&channel='+encodeURIComponent(MESSAGE_CHANNEL));
        if (!threads.some(thread => thread.user_id == chatWidgetCurrent)) chatWidgetCurrent = threads[0]?.user_id || null;
        chatWidgetCurrent = chatWidgetCurrent || threads[0]?.user_id || null;
        $('#chatWidgetThreads').innerHTML = threads.map(t => `<button type="button" class="${t.user_id == chatWidgetCurrent ? 'on' : ''}" onclick="selectChatWidgetThread(${t.user_id},this)"><span class="chat-widget-avatar">${t.profile_photo ? `<img src="${esc(t.profile_photo)}" alt="">` : esc((t.full_name || '?')[0])}</span><span><b>${esc(t.full_name)}</b><small>${esc(t.last || t.user_role)}</small></span></button>`).join('') || '<p class="mut">No conversations yet.</p>';
        if (chatWidgetCurrent) await selectChatWidgetThread(chatWidgetCurrent);
    }
    clearInterval(chatWidgetPoll);
    chatWidgetPoll = setInterval(loadChatWidgetMessages, 3000);
}
async function selectChatWidgetThread(id, button) {
    chatWidgetCurrent = id;
    document.querySelectorAll('#chatWidgetThreads button').forEach(b => b.classList.remove('on'));
    button?.classList.add('on');
    await loadChatWidgetMessages();
}
async function setChatWidgetChannel(channel) {
    if (!['Staff','Admin','Housekeeping'].includes(channel)) return;
    chatWidgetChannel=channel; MESSAGE_CHANNEL=channel; chatWidgetCurrent=U.user_role==='Guest'?U.user_id:null;
    if(U.user_role!=='Guest') {
        const threads=await api('threads',null,'&channel='+encodeURIComponent(channel));
        chatWidgetCurrent=threads[0]?.user_id||null;
        const channelWrap=$('#chatWidgetChannelWrap'); if(channelWrap&&U.user_role==='Admin')channelWrap.innerHTML=messageChannelTabs(channel,true);
        $('#chatWidgetThreads').innerHTML=threads.map(t=>`<button type="button" class="${t.user_id==chatWidgetCurrent?'on':''}" onclick="selectChatWidgetThread(${t.user_id},this)"><span class="chat-widget-avatar">${t.profile_photo?`<img src="${esc(t.profile_photo)}" alt="">`:esc((t.full_name||'?')[0])}</span><span><b>${esc(t.full_name)}</b><small>${esc(t.last||t.user_role)}</small></span></button>`).join('')||'<p class="mut">No conversations yet.</p>';
    }
    await loadChatWidgetMessages();
}
async function loadChatWidgetMessages() {
    if (!chatWidgetCurrent || $('#chatWidgetPanel')?.hidden) return;
    try {
        const d = await api('msgs', null, '&g=' + chatWidgetCurrent + '&channel='+encodeURIComponent(chatWidgetChannel)+'&after=0');
        $('#chatWidgetTitle').textContent = U.user_role==='Guest'?`${tr(chatWidgetChannel==='Admin'?'Owner':chatWidgetChannel==='Housekeeping'?'Housekeeper':'Staff')} · MNB Resort`:(d.name||'Messages');
        const box = $('#chatWidgetMessages');
        if (!box) return;
        box.innerHTML = d.rows.map(m => `<div class="chat-widget-bubble ${m.sender_id == U.user_id ? 'me' : ''}">${m.profile_photo && m.sender_id != U.user_id ? `<img src="${esc(m.profile_photo)}" alt="">` : ''}<div>${esc(m.message_text)}<small>${m.sent_at.slice(11,16)}</small></div></div>`).join('') || '<p class="mut">Say hello</p>';
        box.scrollTop = box.scrollHeight;
    } catch (e) {
        console.error('Floating chat refresh failed:', e);
    }
}
async function sendChatWidgetMessage() {
    const input = $('#chatWidgetInput');
    const text = input?.value.trim();
    if (!chatWidgetCurrent || !text) return;
    input.value = '';
    await T(async () => { await api('send', { g: chatWidgetCurrent, text, channel: chatWidgetChannel }); await loadChatWidgetMessages(); });
}
async function boot() {
document.documentElement.lang = 'en'; document.documentElement.dir='ltr';
const r = await api('me'); if (!r.user) { const googleError=$('#googleAuthError')?.textContent.trim(), landing=$('#landing'); if (googleError) { openAuth(false); showAuthError(googleError); return } if (landing) { landing.classList.remove('hidden'); $('#auth').classList.add('hidden') } else { $('#auth').classList.remove('hidden') } if (sessionStorage.getItem('mnbSignedOut') === '1') { sessionStorage.removeItem('mnbSignedOut'); accountDialog({kind:'success',title:'Signed out',message:'You have been signed out of MNB Resort. See you soon!',actions:[{label:'Continue',primary:true,onClick:event=>event.currentTarget.closest('.account-dialog-backdrop').remove()}]}) } return }
    $('#landing')?.classList.add('hidden');
    const cookieBanner = $('#cookie-banner'); if (cookieBanner) cookieBanner.hidden = true;
    U = r.user; UN = r.unread; MESSAGE_CHANNEL=U.user_role==='Admin'?'Admin':U.user_role==='Housekeeping'?'Housekeeping':'Staff'; $('#auth').classList.add('hidden'); $('#app').classList.remove('hidden');
    $('#tb').innerHTML = ic(dark() ? 'sun' : 'moon'); $('#nb').innerHTML = ic('bell'); $('#pb').innerHTML = ic('user'); $('#lb').innerHTML = ic('out'); scheduleBadge(); await go('home'); const googleNotice=$('#googleSignInNotice'); if(googleNotice)showSignInSuccess(googleNotice.dataset.name||U.full_name,googleNotice.dataset.email||'');
}
async function go(v, arg, preserveScroll = false) {
    const pageScrollY = window.scrollY;
    clearTimeout(poll); clearTimeout(live); clearInterval(clockTimer); if (sc) { sc.stop().catch(() => { }); sc = null } CUR = v; PAGE_ARG = arg; CH = null; TS = ''; const who=$('#who'); if(who)who.textContent = U.user_role + ' · ' + U.full_name;
    const side = $('#side'), navScroll = side.querySelector('.snav')?.scrollLeft || 0;
    side.innerHTML = `<div class="sidebrand"><div class="sidebrandmark">${ic('home')}</div><div class="sidebrandtitle"><b>MNB Resort</b><small>${esc(U.user_role)} console</small></div><button class="rb side-toggle" onclick="toggleSidebar()" title="${SIDE_COLLAPSED ? 'Expand' : 'Collapse'} sidebar">${ic(SIDE_COLLAPSED ? 'list' : 'back')}</button></div><nav class="snav">${NAV[U.user_role].map(n => n[0] == 'group' ? `<div class="snavgroup">${tr(n[2])}</div>` : `<a title="${tr(n[2])}" class="${n[0] == v && JSON.stringify(n[3] || null) == JSON.stringify(arg || null) ? 'on' : ''}" onclick="${n[0] == 'logout' ? 'logout()' : `go('${n[0]}',${n[3] ? `{${Object.entries(n[3]).map(([k, val]) => `${k}:'${val}'`).join(',')}}` : 'null'},true)`}"><span>${ic(n[1])}</span><i>${tr(n[2])}</i>${n[0] == 'msg' ? '<em class="mbd" style="display:none"></em>' : ''}</a>`).join('')}</nav><div class="sideclock"><div class="clocklabel">${ic('clock')}<span>PHILIPPINE TIME</span></div><b id="sideTime">--:--:--</b><small id="sideDate"></small></div>`;
    const nav = side.querySelector('.snav');
    nav.scrollLeft = navScroll;
    const activeLink = nav.querySelector('.on'), navBounds = nav.getBoundingClientRect(), linkBounds = activeLink?.getBoundingClientRect();
    if (linkBounds && linkBounds.left < navBounds.left) nav.scrollLeft -= navBounds.left - linkBounds.left;
    else if (linkBounds && linkBounds.right > navBounds.right) nav.scrollLeft += linkBounds.right - navBounds.right;
    document.querySelector('.shell')?.classList.toggle('side-collapsed', SIDE_COLLAPSED); document.querySelector('#app')?.classList.toggle('staff-dashboard', U.user_role === 'Staff' && v === 'home'); tickClock(); clockTimer = setInterval(tickClock, 1000); badge(); if (typeof V[v] !== 'function') { toast('This menu is not available for your account.', 1); if (v !== 'home') return go('home'); return }
    const main = M();
    if (preserveScroll) main.innerHTML = `<section class="page-state" role="status" aria-live="polite"><span class="page-spinner" aria-hidden="true"></span><b>Loading page…</b><small>This may take a moment on a slow connection.</small></section>`;
    try {
        await V[v](arg);
    } catch (error) {
        console.error(`Could not load the ${v} page:`, error);
        if (CUR === v && preserveScroll) main.innerHTML = `<section class="page-state page-state-error" role="alert"><b>Page could not be loaded</b><p>${esc(error.message || 'Check your internet connection and try again.')}</p><button class="btn sm" type="button" onclick="retryCurrentPage()">Try again</button></section>`;
        else if (CUR === v) toast(error.message || 'The page could not be loaded. Check your internet connection and try again.', 1);
    }
    if (preserveScroll) requestAnimationFrame(() => window.scrollTo({ top: pageScrollY, behavior: 'auto' })); scheduleLiveRefresh()
}
async function retryCurrentPage(button = document.activeElement) {
    const restoreButton = buttonLoading(button, 'Retrying…');
    try { await refreshCurrentView() } finally { restoreButton() }
}
async function refreshCurrentView() {
    const currentView = CUR, render = V[currentView];
    if (typeof render !== 'function') return;
    try {
        await render(PAGE_ARG);
    } catch (error) {
        console.error(`Could not refresh the ${currentView} view:`, error);
        toast(error.message || 'Could not refresh this information. Try again.', 1);
    }
}
function toggleSidebar() { SIDE_COLLAPSED = !SIDE_COLLAPSED; localStorage.setItem('mnbSideCollapsed', SIDE_COLLAPSED ? '1' : '0'); document.querySelector('.shell')?.classList.toggle('side-collapsed', SIDE_COLLAPSED); const b = document.querySelector('.side-toggle'); if (b) { b.title = SIDE_COLLAPSED ? 'Expand sidebar' : 'Collapse sidebar'; b.innerHTML = ic(SIDE_COLLAPSED ? 'list' : 'back') } }
function tickClock() { const t = new Date(), time = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }), date = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }); const a = $('#sideTime'), b = $('#sideDate'); if (a) a.textContent = time.format(t); if (b) b.textContent = date.format(t) }
async function refreshLive() { if (document.hidden || liveBusy || document.querySelector('.modal')) return; liveBusy = true; try { if (CUR == 'home') await V.home(); else if (CUR == 'housekeeping') await V.housekeeping(); else if (CUR == 'housekeepingTasks') await V.housekeepingTasks(); else if (CUR == 'res') await loadRes(); else if (CUR == 'rep') await runRep(); else if (CUR == 'activity') await refreshActivity(); else if (CUR == 'mine') await V.mine(); else if (CUR == 'rooms') await refreshRooms(); else if (CUR == 'availability') await refreshAvailability(); else if (CUR == 'users') await refreshUsers(); else if (CUR == 'profile') await refreshProfile(); else if (CUR == 'book') { const ci = $('#ci')?.value, co = $('#co')?.value; if (ci && co && co > ci) await search() } } catch (e) { console.error('Live refresh failed:', e) } finally { liveBusy = false } }
function scheduleLiveRefresh(delay = 4000) { clearTimeout(live); if (!U || document.hidden || ['msg', 'scan'].includes(CUR)) return; live = setTimeout(async () => { await refreshLive(); scheduleLiveRefresh() }, delay) }
document.addEventListener('visibilitychange', () => { if (!document.hidden) { scheduleBadge(0); if (CUR === 'msg') scheduleMessagePoll(0); else scheduleLiveRefresh(0) } })
/* ---------- shared pieces ---------- */
const keep = rs => (rs.forEach(r => RS[r.reservation_id] = r), rs);
const B = (l, id, st, c = '') => `<button class="btn sm ${c}" onclick="act(${id},'${st}',this)">${l}</button>`;
const btns = r => { const i=r.reservation_id, opts={Pending:[['Confirmed','Confirm'],['Cancelled','Reject']],Confirmed:[['Checked-In','Check-in'],['Cancelled','Cancel']],'Checked-In':[['Completed','Check-out']]}[r.status]||[]; const actions=opts.length?'<select id="booking-action-'+i+'" class="action-select" aria-label="Booking action" onchange="bookingAction('+i+',this)"><option value="">Action</option>'+opts.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>':'<span class="mut">&mdash;</span>'; const paymentButton=r.status==='Checked-In'&&r.payment_status!=='Paid'?'<button class="btn sm ghost" title="Record payment" aria-label="Record payment" onclick="recordPaymentForm('+i+')">'+ic('card')+'</button>':''; return '<div class="booking-actions">'+actions+paymentButton+'<button class="btn sm ghost" title="Open receipt" aria-label="Open receipt" onclick="receipt('+i+')">'+ic('ticket')+'</button><button class="btn sm ghost" title="Message guest" aria-label="Message guest" onclick="go(\'msg\',{id:'+r.guest_id+'})">'+ic('chat')+'</button></div>' };
const resTable = rs => rs.length ? '<table class="booking-table admin-booking-table"><thead><tr><th>#</th><th>Guest</th><th>Room</th><th>Stay</th><th>Pax</th><th>Payment</th><th>Booking status</th><th>Actions</th></tr></thead><tbody>'+keep(rs).map(r=>'<tr><td>#'+r.reservation_id+'</td><td>'+esc(r.full_name)+'<br><small>'+esc(r.phone||'')+'</small></td><td>'+esc(r.room_name)+'</td><td>'+r.check_in_date+'<br><small>to '+r.check_out_date+'</small></td><td>'+r.guest_count+'</td><td><span class="badge '+(r.payment_status||'Unpaid')+'">'+(r.payment_status||'Unpaid')+'</span><br><small>'+money(r.amount_paid||0)+' paid</small></td><td><span class="badge '+r.status+'">'+r.status+'</span>'+(r.checkout_overdue?'<span class="badge checkout-overdue-badge">OVERDUE</span>':'')+'</td><td>'+btns(r)+'</td></tr>').join('')+'</tbody></table>' : '<p class="mut">No reservations.</p>';
function checkoutAlert(rows) {
    const items = rows.slice(0, 3).map(row => `<div class="checkout-alert-item"><span class="checkout-alert-id">#${esc(row.reservation_id)}</span><span>${esc(row.full_name)}</span><small>${esc(row.room_name)}</small></div>`).join('');
    const more = rows.length > 3 ? `<span class="checkout-alert-more">+${rows.length - 3} more overdue</span>` : '';
    return `<div class="n checkout-alert checkout-alert-dashboard c12" role="alert"><b>⚠ ${rows.length} CHECKOUT${rows.length === 1 ? '' : 'S'} OVERDUE</b><div class="checkout-alert-list">${items}${more}</div><button class="btn sm" onclick="go('res',{status:'Checked-In'})">Review check-ins</button></div>`;
}
async function act(id,st,control=document.activeElement){
    const isSelect=control?.tagName==='SELECT',restoreButton=isSelect?()=>{}:buttonLoading(control,'Updating…');
    if(isSelect){control.disabled=true;control.classList.add('is-loading');control.setAttribute('aria-busy','true')}
    try { await T(async()=>{await api('setstatus',{id,st});toast('Booking status updated');if(CUR==='res')await loadRes();else await refreshCurrentView()}) }
    finally { restoreButton();if(isSelect&&control.isConnected){control.disabled=false;control.classList.remove('is-loading');control.removeAttribute('aria-busy')} }
}
function reservationInfo(id) { const r = RS[id]; if (!r) return; const row = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`; modal(`<h3>Reservation #${id}</h3><table class="rt">${row('Guest', esc(r.full_name))}${row('Phone', esc(r.phone || '&mdash;'))}${row('Room', esc(r.room_name))}${row('Stay', `${r.check_in_date} &rarr; ${r.check_out_date}`)}${row('Nights', r.nights)}${row('Guests', r.guest_count)}${row('Rate / night', money(r.rate_per_night))}${row('Total', money(r.nights * r.rate_per_night))}${row('Status', esc(r.status))}${row('Booked on', (r.created_at || '').slice(0, 10))}</table><button class="btn" onclick="receipt(${id})">Open receipt</button>`) }
const roomPhotoList = r => { const value = r?.photo; if (!value) return []; if (Array.isArray(value)) return value.filter(x => typeof x === 'string' && x); try { const parsed = JSON.parse(value); if (Array.isArray(parsed)) return parsed.filter(x => typeof x === 'string' && x) } catch (e) { } return [value] };
const rimg = (r, extra = '') => { const photos = roomPhotoList(r); if (!photos.length) return `<div class="rimg ph">${ic('rooms')}</div>`; return `<div class="room-gallery ${extra}"><div class="room-gallery-track">${photos.map((p, i) => `<img class="rimg" src="${esc(p)}" alt="${esc(r.room_name || 'Room photo')} ${i + 1}" loading="lazy">`).join('')}</div>${photos.length > 1 ? `<button type="button" class="gallery-arrow prev" aria-label="Previous photo" onclick="scrollGallery(this,-1)">‹</button><button type="button" class="gallery-arrow next" aria-label="Next photo" onclick="scrollGallery(this,1)">›</button><span class="gallery-count">${photos.length} photos · swipe to view</span>` : ''}</div>` };
function scrollGallery(button, direction) { const track = button.closest('.room-gallery')?.querySelector('.room-gallery-track'); if (track) track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' }) }
const stat = (i, l, v) => `<div class="n stat c3"><div class="ico">${ic(i)}</div><div><small>${l}</small><div class="big">${v}</div></div></div>`;
const ring = (p, l) => `<svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="50" class="rb0"/><circle cx="60" cy="60" r="50" class="rb1" stroke-dasharray="${3.1416 * p} 999" transform="rotate(-90 60 60)"/><text x="60" y="67" text-anchor="middle">${p}%</text></svg><small>${l}</small>`;
const bars = (d, f = v => v) => { const mx = Math.max(1, ...d.map(x => x[1])); return `<div class="bars-scroll${d.length > 12 ? ' wide' : ''}" role="group" aria-label="Bar chart with ${d.length} categories"><div class="bars" role="list" style="--bar-count:${d.length}">${d.map((x, i) => { const value = f(x[1]); return `<div class="bar" role="listitem" title="${esc(x[0])}: ${esc(value)}"><i style="height:${Math.round(x[1] / mx * 100)}%;--bar-delay:${Math.min(i, 20) * 45}ms"><b>${x[1] ? esc(value) : ''}</b></i><span>${esc(x[0])}</span></div>` }).join('')}</div></div>` };
const hb = (d, f = v => v) => { const mx = Math.max(1, ...d.map(x => x[1])); return d.map(x => `<div class="hb"><span>${esc(x[0])}</span><div><i style="width:${x[1] / mx * 100}%"></i></div><b>${f(x[1])}</b></div>`).join('') || '<p class="mut">No data</p>' };
const ST = ['Pending', 'Confirmed', 'Checked-In', 'Completed', 'Cancelled'], cnt = (rs, s) => rs.filter(r => r.status == s).length;
function formatCheckinReceipt(reservation) {
    if (!reservation.check_in_at) return reservation.check_in_date;
    const checkedInAt = new Date(String(reservation.check_in_at).replace(' ', 'T') + '+08:00');
    return Number.isNaN(checkedInAt.getTime()) ? reservation.check_in_at : checkedInAt.toLocaleString('en-PH', { timeZone: 'Asia/Manila', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
}
function receipt(id) {
    const r = RS[id], tot = r.nights * r.rate_per_night, paid = +r.amount_paid || 0, balance = Math.max(0, tot - paid), has = r.qr_code_hash && ['Confirmed', 'Checked-In'].includes(r.status), row = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`;
    const m = modal(`<div class="logo">MNB<span>Resort</span></div><small>Papaya, Nasugbu, Batangas</small><h3>Booking Receipt</h3><table class="rt">${row('Receipt no.', 'MNB-' + String(id).padStart(5, '0'))}${row('Guest', esc(r.full_name || U.full_name))}${row('Room', esc(r.room_name))}${row('Check-in', formatCheckinReceipt(r))}${row('Check-out', r.check_out_date)}${row('Nights', r.nights)}${row('Guests', r.guest_count)}${row('Rate / night', money(r.rate_per_night))}${row('Total', money(tot))}${row('Payment status', `<span class="badge ${r.payment_status || 'Unpaid'}">${r.payment_status || 'Unpaid'}</span>`)}${row('Amount paid', money(paid))}${row('Remaining balance', money(balance))}${row('Booking status', `<span class="badge ${r.status}">${r.status}</span>`)}${row('Booked on', (r.created_at || '').slice(0, 10))}</table>${has ? '<div id="qr"></div><small>Use this same QR for check-in and check-out. Checkout requires the full balance to be paid.<br>Staff can also enter the code manually:</small><code style="font-size:.7rem;word-break:break-all">' + r.qr_code_hash + '</code>' : '<small>Your QR code appears here once staff confirms the reservation.</small>'}<button class="btn" onclick="print()">Print / Save PDF</button>`);
    if (has) new QRCode(m.querySelector('#qr'), { text: r.qr_code_hash, width: 180, height: 180 })
}
/* ---------- views ---------- */
const V = {};
V.home = async () => {
    if (U.user_role == 'Admin') return adminDashboard();
    if (U.user_role == 'Housekeeping') return V.housekeeping();
    const hi = `<div class="n hero c8"><h1>Hello, ${esc(U.full_name.split(' ')[0])}!</h1><p class="mut">MNB Resort · Papaya, Nasugbu, Batangas</p>`;
    if (U.user_role == 'Guest') {
        const mine = keep(await api('mine')), up = mine.filter(r => ['Pending', 'Confirmed', 'Checked-In'].includes(r.status)).sort((a, b) => a.check_in_date < b.check_in_date ? -1 : 1), n = up[0], rs = await api('avail', null, `&ci=${today()}&co=${today(1)}`);
        M().innerHTML = hi + `<button class="btn" onclick="go('book')">Book a stay</button></div><div class="n card pad c4"><small>Next stay</small><div class="big">${n ? esc(n.room_name) : '—'}</div><small>${n ? n.check_in_date + ' → ' + n.check_out_date : 'No upcoming booking'}</small>${n ? `<span class="badge ${n.status}">${n.status}</span><button class="btn sm" onclick="receipt(${n.reservation_id})">View receipt & QR</button>` : ''}</div>${stat('ticket', 'Upcoming stays', up.length).replace('c3', 'c4')}${stat('check', 'Completed stays', cnt(mine, 'Completed')).replace('c3', 'c4')}${stat('chat', 'Unread messages', UN).replace('c3', 'c4')}<h2 class="c12">Our accommodations</h2>${rs.slice(0, 6).map(r => `<div class="n card c4">${rimg(r)}<h3>${esc(r.room_name)}</h3><small>${esc(r.category)} · up to ${r.capacity} guests</small><b>${money(r.rate_per_night)}<small>/night</small></b><button class="btn sm" onclick="go('book')">Book</button></div>`).join('')}`; return
    }
    const s = await api('stats'), p = await api('list', null, '&st=Pending'), overdue = (await api('list', null, '&st=Checked-In')).filter(r => r.checkout_overdue), mo = await api('report', null, `&p=month&d=${today()}`), n = new Date(+today().slice(0, 4), +today().slice(5, 7), 0).getDate(), dd = Array.from({ length: n }, (_, i) => [i + 1, 0]); mo.forEach(r => dd[+r.check_in_date.slice(8) - 1][1]++);
    const occ = s.rooms ? Math.min(100, Math.round(s.inhouse / s.rooms * 100)) : 0;
    M().innerHTML = hi + `<button class="btn" onclick="go('res')">Manage reservations</button></div>` + (overdue.length ? checkoutAlert(overdue) : '') + `<div class="n card pad c4" style="align-items:center">${ring(occ, 'Occupancy now')}</div>${stat('clock', 'Pending requests', s.pending)}${stat('scan', 'Arrivals today', s.arrivals)}${stat('bed', 'In-house', s.inhouse)}${stat('users', 'Registered guests', s.guests)}<div class="n pad c8"><h2>Check-ins this month</h2>${bars(dd)}</div><div class="n pad c4"><h2>Status this month</h2>${hb(ST.map(x => [x, cnt(mo, x)]))}</div><div class="n pad c12"><h2>Pending reservations</h2><div class="tw">${resTable(p)}</div></div>`
};
V.book = () => {
    M().innerHTML = `<div class="n pad c12"><h2>${tr('Book a stay')}</h2><div class="row"><label>${tr('Check-in')}<input type="date" id="ci" min="${today()}"></label><label>${tr('Check-out')}<input type="date" id="co" min="${today(1)}"></label><label>${tr('Guests')}<input type="number" id="gc" value="2" min="1"></label><button id="availabilitySearch" class="btn" onclick="search()">${tr('Check availability')}</button></div></div><div id="rl" class="c12 g"></div>`;
    $('#ci').addEventListener('change', () => {
        const checkIn = $('#ci').value;
        if (!checkIn) return;
        if (checkIn < today()) toast('Choose a check-in date that is today or later.', 1);
        const minCheckout = new Date(`${checkIn}T00:00:00Z`);
        minCheckout.setUTCDate(minCheckout.getUTCDate() + 1);
        const min = minCheckout.toISOString().slice(0, 10);
        $('#co').min = min > today(1) ? min : today(1);
        if ($('#co').value && $('#co').value < $('#co').min) $('#co').value = '';
    });
    $('#co').addEventListener('change', () => {
        if ($('#co').value && $('#co').value < today()) toast('Choose a check-out date that is today or later.', 1);
        else if ($('#ci').value && $('#co').value && $('#co').value <= $('#ci').value) toast('Choose a check-out date after check-in.', 1);
    });
};
async function search() {
    const ci = $('#ci')?.value || '', co = $('#co')?.value || '', g = +($('#gc')?.value || 0), button = $('#availabilitySearch');
    if (availabilityBusy || !button || button.disabled) return;
    if (ci && ci < today()) return toast('Choose a check-in date that is today or later.', 1);
    if (co && co < today()) return toast('Choose a check-out date that is today or later.', 1);
    if (!ci || !co) return toast('Choose both check-in and check-out dates.', 1);
    if (co <= ci) return toast('Choose a check-out date after check-in.', 1);
    if (!Number.isInteger(g) || g < 1) return toast('Choose at least one guest.', 1);
    availabilityBusy = true;
    const restoreButton = buttonLoading(button, 'Checking availability…');
    try {
        const rs = await api('avail', null, `&ci=${ci}&co=${co}`);
        const n = (new Date(co) - new Date(ci)) / 864e5, results = $('#rl');
        if (!results) return;
        results.innerHTML = rs.map(r => {
            const ok = r.free && r.capacity >= g;
            return `<div class="n card c4">${rimg(r)}<h3>${esc(r.room_name)}</h3><small>${esc(r.category)} · ${g} guest${g === 1 ? '' : 's'} selected · maximum capacity ${r.capacity} guests</small><b class="big">${money(r.rate_per_night)}<small>/night</small></b><small>${n} night(s): ${money(n * r.rate_per_night)}</small>${ok ? `<button class="btn" onclick="reserve(${r.room_id},'${ci}','${co}',${g},${n * r.rate_per_night})">${tr('Reserve')}</button>` : `<span class="badge Cancelled">${r.free ? 'Too many guests' : 'Unavailable'}</span>`}${U?.user_role === 'Guest' ? `<button type="button" class="btn sm ghost favorite-toggle" data-favorite-id="${r.room_id}" aria-pressed="${r.is_favorite ? 'true' : 'false'}" onclick="toggleFavorite(${r.room_id})">${r.is_favorite ? '♥ Saved' : '♡ Save favorite'}</button>` : ''}</div>`;
        }).join('') || '<p>No rooms.</p>';
    } catch (error) {
        toast(error.message, 1);
    } finally {
        availabilityBusy = false;
        restoreButton();
    }
}
async function reserve(room, ci, co, guests, total) {
    await T(async () => {
        const settings = await api('settings'), percent = +settings.downpayment_percent || 20, hours = +settings.downpayment_deadline_hours || 24, amount = Math.round(total * percent) / 100;
        const policyModal = modal(`<button class="booking-modal-close" type="button" aria-label="Close booking policy" onclick="this.closest('.modal').remove()">×</button><h3>${tr('Booking policy')}</h3><p>${esc(tr('No-refund downpayment'))}: ${percent}% (${money(amount)}). ${esc(tr('Payment deadline warning'))}</p><p>${esc(tr('No refund policy'))}</p><button id="bookingPolicyAccepted" class="policy-accept" type="button" role="checkbox" aria-checked="false" aria-labelledby="bookingPolicyLabel" onclick="toggleBookingPolicy(this)"><span class="policy-checkbox-box" aria-hidden="true"></span><span id="bookingPolicyLabel">${esc(tr('I agree to the booking and downpayment policy'))}</span></button><small>${esc(tr('Pay by'))} ${hours} ${tr(hours === 1 ? 'hour' : 'hours')} ${tr('after booking')}</small><div id="bookingProgress" class="booking-progress" role="status" aria-live="polite" hidden><span class="booking-progress-line"></span><span>${tr('Processing booking')}</span></div><button id="bookingContinue" class="btn" type="button" onclick="confirmReservation(${room},'${ci}','${co}',${guests},${total})">${tr('Continue to payment')}</button>`, false);
        policyModal.querySelector('.mbox').classList.add('booking-policy-modal');
    });
}
function toggleBookingPolicy(button) {
    button.setAttribute('aria-checked', String(button.getAttribute('aria-checked') !== 'true'));
}
async function confirmReservation(room, ci, co, guests, total) {
    if ($('#bookingPolicyAccepted')?.getAttribute('aria-checked') !== 'true') return toast(tr('Please accept the booking policy to continue.'), 1);
    const button = $('#bookingContinue'), progress = $('#bookingProgress');
    if (!button || button.disabled) return;
    button.disabled = true;
    if (progress) progress.hidden = false;
    await T(async () => {
        const result = await api('reserve', { room, ci, co, guests, policy_accepted: true });
        document.querySelectorAll('.modal').forEach(item => item.remove());
        showDownpaymentInstructions(result);
        await go('mine');
    });
    if (button.isConnected) {
        button.disabled = false;
        if (progress) progress.hidden = true;
    }
}
function gcashPaymentDetailsMarkup(settings) {
    const accountDetails = [
        settings.gcash_account_name ? `<div class="gcash-detail-row"><span>${tr('Account name')}</span><strong>${esc(settings.gcash_account_name)}</strong></div>` : '',
        settings.gcash_account_number ? `<div class="gcash-detail-row"><span>${tr('GCash number')}</span><strong>${esc(settings.gcash_account_number)}</strong></div>` : ''
    ].join('');
    const qr = settings.gcash_qr_url
        ? `<div class="gcash-qr-block"><span>${tr('GCash QR code')}</span><img class="downpayment-qr" src="${esc(settings.gcash_qr_url)}" alt="GCash QR code"></div>`
        : '';
    return accountDetails || qr ? `<section class="gcash-payment-card"><h4>GCash payment details</h4>${accountDetails}${qr}</section>` : '';
}
function showDownpaymentInstructions(booking) {
    const deadline = new Date(String(booking.deadline_at).replace(' ', 'T') + '+08:00').toLocaleString('en-PH');
    const paymentModal = modal(`<button class="booking-modal-close" type="button" aria-label="Close payment instructions" onclick="this.closest('.modal').remove()">×</button><div class="booking-payment-heading"><div><h3>${tr('Downpayment required')}</h3><span>#${booking.reservation_id}</span></div></div><div class="booking-payment-summary"><div><span>${tr('Downpayment amount')}</span><strong>${money(booking.downpayment)} <small>(${booking.downpayment_percent}%)</small></strong></div><div><span>${tr('Pay by')}</span><strong>${esc(deadline)}</strong></div></div><p class="payment-deadline-warning">${tr('Payment deadline warning')}</p>${gcashPaymentDetailsMarkup(booking)}<div class="payment-proof-field"><div><strong>Proof of payment</strong><small>Upload a screenshot or receipt after paying.</small></div><div class="payment-proof-picker"><button class="btn ghost" type="button" aria-controls="downpaymentProof" onclick="chooseDownpaymentProof()">Choose file</button><span id="downpaymentFileName">No file chosen</span><input id="downpaymentProof" class="payment-proof-input" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Payment proof image" onchange="updateDownpaymentFileName(this)"></div><small class="payment-proof-hint">JPEG, PNG, or WebP · max 3 MB</small><small id="downpaymentFileError" class="payment-proof-error" role="alert" hidden></small></div><div class="payment-instruction-actions"><button id="downpaymentSubmit" class="btn" type="button" onclick="submitDownpayment(${booking.reservation_id},${booking.downpayment})">${tr('Submit GCash proof')}</button><button class="btn ghost" type="button" onclick="this.closest('.modal').remove()">Pay later</button></div>`, false);
    paymentModal.querySelector('.mbox').classList.add('booking-payment-modal');
}
function chooseDownpaymentProof() {
    const input = $('#downpaymentProof');
    if (!input) return;
    if (typeof input.showPicker === 'function') input.showPicker();
    else input.click();
}
function updateDownpaymentFileName(input) {
    const fileName = $('#downpaymentFileName');
    if (fileName) fileName.textContent = input.files[0]?.name || 'No file chosen';
    validatePaymentProof(input, 'downpaymentFileError');
}
function validatePaymentProof(input, errorId) {
    const file = input?.files[0], error = document.getElementById(errorId);
    if (!error) return !file || paymentProofFormatValid(file);
    if (file && !paymentProofFormatValid(file)) {
        error.textContent = '⚠ Choose a JPEG, PNG, or WebP image file.';
        error.hidden = false;
        return false;
    }
    error.textContent = '';
    error.hidden = true;
    return true;
}
function paymentProofFormatValid(file) {
    const accepted = ['image/jpeg', 'image/png', 'image/webp'];
    if (accepted.includes(file.type.toLowerCase())) return true;
    return !file.type && /\.(jpe?g|png|webp)$/i.test(file.name);
}
async function submitDownpayment(id, amount) {
    const button = $('#downpaymentSubmit');
    if (!button || button.disabled) return;
    const restoreButton = buttonLoading(button, 'Submitting proof…');
    try {
        await T(async () => {
            const input = $('#downpaymentProof'), file = input?.files[0];
            if (!file) return toast(tr('Choose a payment proof image first.'), 1);
            if (!validatePaymentProof(input, 'downpaymentFileError')) return toast('⚠ Choose a JPEG, PNG, or WebP image file.', 1);
            if (file.size > 3e6) return toast(tr('Image must be under 3 MB.'), 1);
            const proof = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file) });
            await api('submitpayment', { reservation_id: id, amount, method: 'GCash', proof, kind: 'Downpayment' });
            document.querySelectorAll('.modal').forEach(item => item.remove());
            toast(tr('Payment proof sent'));
            await go('mine');
        });
    } finally {
        restoreButton();
    }
}
async function resumeDownpayment(id) {
    await T(async () => {
        const data = await api('payments'), booking = data.bookings.find(item => +item.reservation_id === +id);
        if (!booking || booking.status !== 'Pending') return toast('This booking is no longer awaiting a downpayment.', 1);
        showDownpaymentInstructions({ ...data.settings, reservation_id: id, downpayment: +booking.downpayment_amount, downpayment_percent: +booking.downpayment_percent, deadline_at: booking.downpayment_deadline_at });
    });
}
V.mine = async () => { const rs = keep(await api('mine')); M().innerHTML = `<div class="n pad c12"><h2>My bookings</h2><div class="tw">${rs.length ? `<table><tr><th>#</th><th>Room</th><th>Stay</th><th>Total</th><th>Status</th><th></th></tr>${rs.map(r => `<tr><td>${r.reservation_id}</td><td>${esc(r.room_name)}<br><small>${r.guest_count} guests</small></td><td>${r.check_in_date} → ${r.check_out_date}</td><td>${money(r.nights * r.rate_per_night)}</td><td><span class="badge ${r.status}">${r.status}</span></td><td class="acts"><button class="btn sm" onclick="receipt(${r.reservation_id})">Receipt & QR</button>${['Pending', 'Confirmed'].includes(r.status) ? `<button class="btn sm bad" onclick="cancelR(${r.reservation_id})">Cancel</button>` : ''}</td></tr>`).join('')}</table>` : '<p class="mut">No bookings yet.</p>'}</div></div>` };
async function cancelR(id) { if (confirm('Cancel this reservation?')) T(async () => { await api('cancel', { id }); go('mine') }) }
V.res = (arg) => { const selected = arg?.status || ''; M().innerHTML = `<div class="n pad c12"><div class="row"><h2>Bookings</h2><select id="fs" onchange="loadRes()"><option value="" ${selected == '' ? 'selected' : ''}>All statuses</option>${ST.map(s => `<option ${selected == s ? 'selected' : ''}>${s}</option>`).join('')}</select><input type="date" id="rfrom" onchange="loadRes()"><input type="date" id="rto" onchange="loadRes()"><input id="fq" placeholder="Search guest / room / #" oninput="loadRes()"></div><div class="tw" id="rt"></div></div>`; loadRes() };
async function loadRes() { const rs = await api('list', null, '&st=' + encodeURIComponent($('#fs').value) + '&s=' + encodeURIComponent($('#fq').value) + '&from=' + ($('#rfrom').value || '') + '&to=' + ($('#rto').value || '')); $('#rt').innerHTML = resTable(rs) }
const bookingsViewBase=V.res; V.res=arg=>{bookingsViewBase(arg);const sel=document.createElement('select');sel.id='fp';sel.setAttribute('aria-label','Payment status');sel.innerHTML='<option value="">All payment statuses</option><option value="unpaid">Unpaid</option><option value="paid">Paid</option>';sel.onchange=loadRes;$('#fs').after(sel);$('#fs').parentElement.classList.add('booking-filters')};
function bookingAction(id,el){const st=el.value;el.value='';if(st)act(id,st,el)}
loadRes=async()=>{const rs=await api('list',null,'&st='+encodeURIComponent($('#fs')?.value||'')+'&payment='+encodeURIComponent($('#fp')?.value||'')+'&s='+encodeURIComponent($('#fq')?.value||'')+'&from='+($('#rfrom')?.value||'')+'&to='+($('#rto')?.value||''));if($('#rt'))$('#rt').innerHTML=resTable(rs)};
V.scan = () => { QR_BUSY = false; M().innerHTML = `<div class="n pad c6"><h2>Scan reservation QR</h2><p class="mut">Scan the guest QR or enter its code. Confirm check-in/check-out in the popup.</p><div id="reader"></div><div class="row"><input id="mc" placeholder="Or type the QR code manually"><button class="btn" onclick="lookup($('#mc').value)">Verify code</button></div></div><div class="n pad c6"><h2>Result</h2><div id="sr"><p class="mut">Waiting for a scan...</p></div></div>`; startQrScanner(); };
function startQrScanner(attempt = 0) {
    if (!$('#reader')) return;
    if (!window.Html5Qrcode) {
        if (attempt < 20) return setTimeout(() => startQrScanner(attempt + 1), 250);
        $('#reader').innerHTML = '<p class="mut">QR camera library could not load. Use manual entry.</p>';
        return;
    }
    sc = new Html5Qrcode('reader');
    sc.start({ facingMode: 'environment' }, { fps: 12, qrbox: { width: 220, height: 220 }, aspectRatio: 1 }, t => lookup(t), () => { }).catch(() => {
        $('#reader').innerHTML = '<p class="mut">Camera unavailable (needs HTTPS or localhost + permission). Use manual entry.</p>';
    });
}
function playCheckoutAlarm() { try { const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;const ctx=new Ctx();[0,.22,.44].forEach(delay=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=880;gain.gain.setValueAtTime(.001,ctx.currentTime+delay);gain.gain.exponentialRampToValueAtTime(.16,ctx.currentTime+delay+.025);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+delay+.15);osc.connect(gain);gain.connect(ctx.destination);osc.start(ctx.currentTime+delay);osc.stop(ctx.currentTime+delay+.16)});setTimeout(()=>ctx.close(),900)}catch(e){} }
async function lookup(c) { if (QR_BUSY) return; const code = (c || '').trim(); if (!code) return toast('Scan a QR or enter its code.', 1); QR_BUSY = true; if (sc) sc.stop().catch(() => { }); try { const r = await api('scan', { code }), action = r.next_action, overdue = action == 'Check-Out' && !!r.checkout_overdue, title = action == 'Check-In' ? 'Confirm check-in' : 'Confirm check-out', alert = overdue ? `<div class="checkout-alert" role="alert"><b>⚠ CHECKOUT OVERDUE</b><span>Scheduled checkout was ${esc(r.checkout_due_at)}. Checkout can still be completed; collect any balance separately.</span></div>` : '', balance = action == 'Check-Out' ? `<p>Total: <b>${money(r.total)}</b> · Paid: <b>${money(r.amount_paid)}</b> · Balance: <b>${money(r.remaining_balance)}</b></p>` : '', m = modal(`<h3>${title}?</h3>${alert}<p><b>${esc(r.full_name)}</b></p><p>${esc(r.room_name)} - ${r.guest_count} guests</p><p>${r.check_in_date} &rarr; ${r.check_out_date}</p><span class="badge ${r.status}">${r.status}</span>${balance}<div class="row"><button class="btn" id="qrok">Confirm ${action}</button><button class="btn ghost" id="qrcancel">Cancel</button></div>`), box = m.querySelector('.mbox'), close = box.lastElementChild; if(overdue)playCheckoutAlarm(); const resume = () => { m.remove(); QR_BUSY = false; setTimeout(startQrScanner, 180) }; close.onclick = resume; m.querySelector('#qrcancel').onclick = resume; m.querySelector('#qrok').onclick = () => confirmQr(code, m, action) } catch (e) { QR_BUSY = false; $('#sr').innerHTML = `<span class="badge Cancelled">${esc(e.message)}</span><button class="btn sm ghost" onclick="go('scan')">Scan another</button>`; setTimeout(startQrScanner, 180) } }
async function confirmQr(code, m, action) { const b = m.querySelector('#qrok'); b.disabled = true; b.textContent = 'Processing...'; try { const r = await api('checkqr', { code }); m.remove(); QR_BUSY = false; const next = r.status == 'Checked-In', msg = next ? 'Check-in complete. The guest keeps using the same QR at checkout.' : r.email_sent ? 'Check-out complete. The thank-you email was sent.' : 'Check-out complete, but the thank-you email could not be sent. Check the guest email and SMTP settings in the server .env file.'; $('#sr').innerHTML = `<div class="card"><h3>${esc(r.full_name)}</h3><span>${esc(r.room_name)} - ${r.guest_count} guests</span><span>${r.check_in_date} &rarr; ${r.check_out_date}</span><span class="badge ${r.status}">${r.status}</span><small>${msg}</small><button class="btn sm ghost" onclick="go('scan')">Scan next guest</button></div>`; setTimeout(startQrScanner, 220) } catch (e) { m.remove(); QR_BUSY = false; $('#sr').innerHTML = `<span class="badge Cancelled">${esc(e.message)}</span>`; setTimeout(startQrScanner, 180) } }

function openRoomPicker() { const i = $('#roomfile'); if (!i) return; try { if (i.showPicker) i.showPicker(); else i.click() } catch (e) { i.click() } }
function renderPhotoPreview() { const box = $('#photoPreview'); if (!box) return; box.innerHTML = PH.map((p, i) => `<div class="photo-preview"><img src="${esc(p)}" alt="Room photo ${i + 1}"><button type="button" class="photo-remove" aria-label="Remove photo ${i + 1}" onclick="removeRoomPhoto(${i})">×</button><small>${i + 1}</small></div>`).join('') || '<p class="mut">No photos added yet.</p>' }
function removeRoomPhoto(index) { PH.splice(index, 1); renderPhotoPreview() }
function compressRoomPhoto(file) { return new Promise((resolve, reject) => { const im = new Image(); im.onerror = () => reject(new Error(`Could not open ${file.name}.`)); im.onload = () => { const scale = Math.min(1, 1100 / im.width, 1100 / im.height), c = document.createElement('canvas'); c.width = Math.round(im.width * scale); c.height = Math.round(im.height * scale); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); let data = ''; for (const q of [.82, .72, .62, .52]) { data = c.toDataURL('image/jpeg', q); if (data.length < 900000) break } URL.revokeObjectURL(im.src); data.length < 900000 ? resolve(data) : reject(new Error(`${file.name} is too large after compression.`)) }; im.src = URL.createObjectURL(file) }) }
async function pick(inp) { const files = [...(inp.files || [])]; if (!files.length) return; if (files.length > 6) { toast('Select up to 6 photos per room.', 1); inp.value = ''; return } if (files.some(f => !['image/jpeg', 'image/png', 'image/webp'].includes(f.type))) { toast('Use JPEG, PNG, or WebP room photos.', 1); inp.value = ''; return } try { PH = await Promise.all(files.map(compressRoomPhoto)); renderPhotoPreview() } catch (e) { toast(e.message, 1) } finally { inp.value = '' } }
function roomForm(id) {
    const r = ROOMS.find(x => x.room_id == id) || { room_name: '', category: 'Room', capacity: 2, rate_per_night: 0, is_available: 1, photo: '' };
    PH = roomPhotoList(r).slice();
    const cats = [...new Set(['Room', 'Suite', 'Cottage', 'Event', r.category].filter(Boolean))];
    const categoryOptions = cats.map(c => `<option value="${esc(c)}" ${c == r.category ? 'selected' : ''}>${esc(c)}</option>`).join('');
    const m = modal(`<h3>${id ? 'Edit' : 'Add'} accommodation</h3><div class="roomform"><div class="photo-manager"><div id="photoPreview" class="photo-preview-list"></div><button type="button" class="btn sm ghost" onclick="openRoomPicker()">Choose photos</button><small class="mut">Select up to 6 pictures. Selecting a new group replaces the current set.</small><input id="roomfile" class="roomfile" type="file" accept="image/jpeg,image/png,image/webp" multiple onchange="pick(this)"></div><label>Room / cottage name<input id="rmn" placeholder="e.g. Garden Cottage" value="${esc(r.room_name)}"></label><label>Category<select id="rmc">${categoryOptions}</select></label><label>Description<textarea id="rmd" maxlength="500">${esc(r.description || '')}</textarea></label><label>Amenities<textarea id="rma" maxlength="500">${esc(r.amenities || '')}</textarea></label><label>Guest capacity<input id="rmp" type="number" min="1" placeholder="Number of guests" value="${r.capacity}"></label><label>Rate per night (&#8369;)<input id="rmr" type="number" min="0" step="0.01" placeholder="0.00" value="${r.rate_per_night}"></label><label class="checkrow" for="rmo"><input type="checkbox" id="rmo" ${r.is_available == 1 ? 'checked' : ''}><span>Available to book</span></label><button type="button" class="btn sm ghost" id="rms">Save accommodation</button></div>`);
    renderPhotoPreview();
    m.querySelector('#rms').onclick = () => T(async () => { const y = window.scrollY, button=m.querySelector('#rms'); button.disabled=true; button.textContent='Saving…'; try { await api('saveroom', { id, name: $('#rmn').value, category: $('#rmc').value, description: $('#rmd').value, amenities: $('#rma').value, capacity: $('#rmp').value, rate: $('#rmr').value, open: $('#rmo').checked, photos: PH }); m.remove(); toast(id ? 'Accommodation changes saved' : 'Accommodation added'); await refreshRooms(); requestAnimationFrame(() => window.scrollTo(0, y)) } catch(e) { button.disabled=false; button.textContent='Save accommodation'; throw e } })
}
async function shiftCal(step) { const el = $('#cm'), d = new Date(el.value + '-01T12:00:00'); d.setMonth(d.getMonth() + step); el.value = d.toISOString().slice(0, 7); cal() }
async function cal() { const el = $('#cm'); if (!el || !el.value) return; const m = el.value, [y, mo] = m.split('-').map(Number), n = new Date(y, mo, 0).getDate(), offset = new Date(y, mo - 1, 1).getDay(), open = ROOMS.filter(r => r.is_available == 1).length; const rs = await api('list', null, `&act=1&from=${m}-01&to=${m}-${n}`); let h = `<div class="cal">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(x => `<div class="calhead">${x}</div>`).join('')}${'<div class="day empty"></div>'.repeat(offset)}`; for (let d = 1; d <= n; d++) { const ds = `${m}-${String(d).padStart(2, '0')}`, booked = rs.filter(r => r.check_in_date <= ds && r.check_out_date > ds), c = booked.length, alpha = (0.08 + (open ? Math.min(1, c / open) : 0) * 0.3).toFixed(2); h += `<button class="day" style="--booking-alpha:${alpha}" onclick="calendarDay('${ds}')"><b>${d}</b><small>${c}/${open} booked</small></button>` } $('#cal').innerHTML = h + '</div><small>Booked rooms / open rooms per night. Select a day to view reservations.</small>' }
async function calendarDay(ds) { const rs = await api('list', null, `&act=1&from=${ds}&to=${ds}`), active = rs.filter(r => r.check_in_date <= ds && r.check_out_date > ds); modal(`<h3>Reservations for ${ds}</h3>${active.length ? `<div class="daylist">${active.map(r => `<button class="btn ghost" onclick="this.closest('.modal').remove();reservationInfo(${r.reservation_id})">#${r.reservation_id} - ${esc(r.room_name)} - ${esc(r.full_name)} (${r.status})</button>`).join('')}</div>` : '<p class="mut">No active reservations this day.</p>'}`) }
/* ---------- messenger (2-second incremental updates) ---------- */
V.msg = async (arg) => {
    const guest = U.user_role == 'Guest', admin = U.user_role === 'Admin';
    MESSAGE_CHANNEL = guest ? 'Staff' : admin ? 'Admin' : U.user_role;
    const threadSide = guest ? '' : `<div class="threadside">${admin ? `<div id="messageChannelTabs" class="message-channel-tabs" role="group" aria-label="${tr('Message department')}">${messageChannelTabs(MESSAGE_CHANNEL)}</div>` : ''}<div class="archtoggle"><button class="btn sm" onclick="toggleMsgArchive(0)">Inbox</button><button class="btn sm ghost" onclick="toggleMsgArchive(1)">Archived</button></div><div class="thl" id="thl"></div></div>`;
    const guestChannel = guest ? `<label class="msg-channel-control"><select id="messageChannel" aria-label="${tr('Send to')}" title="${tr('Send to')}" onchange="setMessageChannel(this.value)">${messageChannelOptions(MESSAGE_CHANNEL)}</select></label>` : '';
    MSG_ARCH = 0; messageCursors = Object.create(null); messageReadCursors = Object.create(null); messageRenderKey = ''; messageLastDay = '';
    M().innerHTML = `<div class="n wa ${guest ? 'solo chatopen' : ''}" id="wa">${threadSide}<div class="chatw"><div class="chh"><button class="rb bk" onclick="backToThreads()">${ic('back')}</button><div class="av" id="cav">${guest ? 'M' : ''}</div><div class="chat-contact"><b id="ch">${guest ? 'MNB Resort Staff' : ''}</b>${guestChannel}</div></div><div id="chatbox" class="chatbox"></div><div class="cmp"><input id="mt" placeholder="${tr('Type a message')}" onkeydown="event.key=='Enter'&&sendMsg()"><button class="rb ac" onclick="sendMsg()">${ic('send')}</button></div></div></div>`;
    if (!guest) enableThreadLongPress();
    if (guest) await chat(U.user_id); else { await threads(); if (arg && arg.id) await chat(arg.id) }
    scheduleMessagePoll()
};
function messageChannelOptions(selected) { return [['Staff',tr('Staff')],['Admin',tr('Owner')],['Housekeeping',tr('Housekeeper')]].map(([value,label])=>`<option value="${value}" ${selected===value?'selected':''}>${label}</option>`).join('') }
function messageChannelTabs(selected, widget = false) { const admin=U.user_role==='Admin', tabs=[['Staff',tr('Staff')],['Admin',admin?'Customers':tr('Owner')],['Housekeeping',admin?'Housekeeping':tr('Housekeeper')]]; return tabs.map(([value,label])=>`<button type="button" class="message-channel-tab ${selected===value?'active':''}" aria-pressed="${selected===value}" onclick="${widget?'setChatWidgetChannel':'setMessageChannel'}('${value}')">${label}</button>`).join('') }
async function setMessageChannel(channel) {
    if (!['Staff','Admin','Housekeeping'].includes(channel)) return;
    MESSAGE_CHANNEL = channel; TS = ''; messageCursors = Object.create(null); messageReadCursors = Object.create(null); messageRenderKey = ''; messageLastDay = '';
    const tabs=$('#messageChannelTabs'); if(tabs)tabs.innerHTML=messageChannelTabs(channel);
    const box=$('#chatbox'); if(box)box.innerHTML='';
    if(U.user_role==='Guest')await chat(U.user_id);else{await threads();if(CH)await chat(CH)}
}
function backToThreads() { CH = null; $('#wa')?.classList.remove('chatopen') }
function enableThreadLongPress() {
    const list = $('#thl');
    if (!list || list.dataset.longPressReady) return;
    list.dataset.longPressReady = '1';
    let timer = 0, longPressed = false, startX = 0, startY = 0;
    list.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
        const row = e.target.closest('.threadrow');
        if (!e.target.closest('.threadactions button')) {
            list.querySelectorAll('.threadrow.actions-visible').forEach(item => item.classList.remove('actions-visible'));
        }
        if (!row) return;
        clearTimeout(timer);
        longPressed = false;
        startX = e.clientX; startY = e.clientY;
        timer = setTimeout(() => { row.classList.add('actions-visible'); longPressed = true; }, 500);
    });
    const cancel = () => { clearTimeout(timer); timer = 0 };
    list.addEventListener('pointerup', cancel);
    list.addEventListener('pointercancel', cancel);
    list.addEventListener('pointermove', e => {
        if (timer && (Math.abs(e.clientX - startX) > 12 || Math.abs(e.clientY - startY) > 12)) cancel();
    });
    list.addEventListener('click', e => {
        if (!longPressed) return;
        e.preventDefault(); e.stopImmediatePropagation(); longPressed = false;
    }, true);
    list.addEventListener('contextmenu', e => { if (e.target.closest('.threadrow')) e.preventDefault() });
}
async function threads() {
    if (messageThreadsBusy || !$('#thl')) return;
    messageThreadsBusy = true;
    try {
        const th = await api('threads', null, '&arch=' + MSG_ARCH + '&channel=' + encodeURIComponent(MESSAGE_CHANNEL));
        const s = JSON.stringify(th) + CH + MSG_ARCH + MESSAGE_CHANNEL;
        if (s == TS || !$('#thl')) return;
        TS = s;
        $('#thl').innerHTML = th.map(t => {
            const role = t.user_role === 'Guest' ? 'Customer' : t.user_role;
            const actions = t.last_at ? `<button type="button" class="thread-menu-toggle" aria-label="Conversation actions" title="Conversation actions" onclick="toggleThreadActions(this)">⋮</button><div class="threadactions"><button class="btn sm ghost" onclick="msgAction(${t.user_id},'${MSG_ARCH ? 'unarchive' : 'archive'}')">${MSG_ARCH ? 'Unarchive' : 'Archive'}</button><button class="btn sm bad" onclick="msgAction(${t.user_id},'delete')">Delete</button></div>` : '';
            return `<div class="threadrow"><a class="${t.user_id == CH ? 'on' : ''}" onclick="chat(${t.user_id})"><span class="av">${t.profile_photo ? `<img src="${esc(t.profile_photo)}" alt="${esc(t.full_name)}">` : esc((t.full_name || '?')[0])}</span><span class="tm"><b>${esc(t.full_name)}</b><small>${esc(role)}${t.last ? ` · ${esc(t.last)}` : ''}</small></span><span class="tr"><small>${(t.last_at || '').slice(11, 16)}</small>${+t.unread ? `<em>${t.unread}</em>` : ''}</span></a>${actions}</div>`;
        }).join('') || '<p class="mut pad">No contacts or conversations yet.</p>';
    } finally { messageThreadsBusy = false }
}
function toggleThreadActions(button) { const row = button.closest('.threadrow'), wasOpen = row.classList.contains('menu-open'); document.querySelectorAll('.threadrow.menu-open').forEach(item => item.classList.remove('menu-open')); if (!wasOpen) row.classList.add('menu-open') }
async function toggleMsgArchive(v) { MSG_ARCH = v; TS = ''; document.querySelector('.cmp').style.display = v ? 'none' : ''; await threads(); if (CH) await chat(CH) }
async function msgAction(g, action) {
    if (action === 'delete') {
        const dialog = modal('<div class="conversation-delete-confirm"><h3>Delete conversation?</h3><p>This will permanently delete all messages in this conversation. This action cannot be undone.</p><div class="row"><button type="button" class="btn sm ghost" data-delete-cancel>Cancel</button><button type="button" class="btn sm bad" data-delete-confirm>Delete conversation</button></div></div>', false);
        dialog.querySelector('[data-delete-cancel]').onclick = () => dialog.remove();
        dialog.querySelector('[data-delete-confirm]').onclick = async () => {
            dialog.remove();
            await T(async () => {
                await api('delthread', { g, channel: MESSAGE_CHANNEL, arch: 1 });
                if (CH == g) { CH = null; $('#chatbox').innerHTML = '<p class="mut" style="margin:auto">Select a conversation to view messages.</p>' }
                TS = ''; await threads();
            });
        };
        return;
    }
    await T(async () => {
        await api('archivethread', { g, channel: MESSAGE_CHANNEL, arch: action === 'unarchive' ? 0 : 1 });
        if (CH == g) { CH = null; $('#chatbox').innerHTML = '<p class="mut" style="margin:auto">Select a conversation to view messages.</p>' }
        TS = ''; await threads();
    });
}
async function chat(g) {
    CH = g; const key = g + ':' + MSG_ARCH + ':' + MESSAGE_CHANNEL; if (messageRequests.has(key)) return; messageRequests.add(key);
    try {
        const after = key === messageRenderKey ? messageCursors[key] || 0 : 0, d = await api('msgs', null, '&g=' + g + '&arch=' + MSG_ARCH + '&channel=' + encodeURIComponent(MESSAGE_CHANNEL) + '&after=' + after), b = $('#chatbox');
        if (!b || key !== CH + ':' + MSG_ARCH + ':' + MESSAGE_CHANNEL) return;
        const newConversation = messageRenderKey !== key, wasNearBottom = b.scrollHeight - b.scrollTop - b.clientHeight < 80;
        if (newConversation) { b.innerHTML = ''; messageRenderKey = key; messageLastDay = '' }
        $('#wa').classList.add('chatopen'); if (U.user_role != 'Guest') { $('#ch').textContent = d.name || ''; $('#cav').innerHTML = d.profile_photo ? `<img src="${esc(d.profile_photo)}" alt="${esc(d.name)}">` : esc((d.name || '?')[0]) }
        if (d.rows.length) {
            const html = d.rows.map(m => { const me = m.sender_id == U.user_id, day = m.sent_at.slice(0, 10), sep = day != messageLastDay ? `<div class="dsep">${day == today() ? 'Today' : day}</div>` : ''; messageLastDay = day; return sep + `<div class="bub ${me ? 'me' : ''}" data-message-id="${m.message_id}">${me ? '' : `<span class="bub-sender">${m.profile_photo ? `<img src="${esc(m.profile_photo)}" alt="">` : `<b>${esc((m.full_name || '?')[0])}</b>`}<small>${esc(m.full_name)}</small></span>`}${esc(m.message_text)}<i>${m.sent_at.slice(11, 16)}${me ? ` <span class="${m.is_read == 1 ? 'rd' : ''}">✓✓</span>` : ''}</i></div>` }).join('');
            b.insertAdjacentHTML('beforeend', html); messageCursors[key] = Math.max(after, +d.rows[d.rows.length - 1].message_id);
            if (newConversation || wasNearBottom) b.scrollTop = b.scrollHeight;
        } else if (newConversation) b.innerHTML = '<p class="mut" style="margin:auto">Say hello</p>';
        const readThrough = +d.read_through || 0; if (!MSG_ARCH && readThrough > (messageReadCursors[key] || 0)) { b.querySelectorAll('.bub.me[data-message-id]').forEach(row => { if (+row.dataset.messageId <= readThrough) row.querySelector('i span')?.classList.add('rd') }); messageReadCursors[key] = readThrough }
    } finally { messageRequests.delete(key) }
}
function scheduleMessagePoll(delay = 2000) { clearTimeout(poll); if (CUR !== 'msg') return; poll = setTimeout(pollMessages, delay) }
async function pollMessages() { if (CUR !== 'msg' || messagePollBusy) return; if (document.hidden) return scheduleMessagePoll(); messagePollBusy = true; try { if (U.user_role !== 'Guest') await threads(); if (CH) await chat(CH) } catch (e) { console.error('Message refresh failed:', e) } finally { messagePollBusy = false; scheduleMessagePoll() } }
async function sendMsg() { if (MSG_ARCH) return toast('Restore this message before replying.', 1); const t = $('#mt').value.trim(); if (!t || !CH) return; $('#mt').value = ''; await T(async () => { await api('send', { g: CH, text: t, channel: MESSAGE_CHANNEL }); await chat(CH) }) }
/* ---------- reports with graphs ---------- */
V.rep = async () => { M().innerHTML = `<div class="n pad c12 report-shell"><header class="report-heading"><div><span class="dashboard-eyebrow">MNB RESORT ANALYTICS</span><h1>Reports & performance</h1><p class="mut">Explore MNB Resort bookings, revenue, guest counts, and room demand.</p></div><div class="report-toolbar"><label>Period<select id="rp"><option value="day">Daily</option><option value="month">Monthly</option><option value="year">Yearly</option></select></label><label>Date<input type="date" id="rd" value="${today()}"></label><label>Status<select id="rf"><option value="">All statuses</option>${ST.map(s => `<option>${s}</option>`).join('')}</select></label><button type="button" class="btn sm ghost" onclick="T(runRep)">Update report</button><div class="report-exports"><button type="button" class="btn sm ghost" onclick="csv()">Export CSV</button><button type="button" class="btn sm ghost" onclick="print()">Print report</button></div></div></header><div id="ro" class="g report-grid"></div></div>`; await runRep() };
async function runRep() {
    const f = $('#rf').value, p = $('#rp').value, [y, mo] = $('#rd').value.split('-').map(Number); RR = (await api('report', null, `&p=${p}&d=${$('#rd').value}`)).filter(r => !f || r.status == f);
    if (!$('#ro')) return;
    const paid = RR.filter(r => !['Cancelled', 'Pending'].includes(r.status)), rev = paid.reduce((a, r) => a + r.nights * r.rate_per_night, 0); let data;
    if (p == 'day') { const m = {}; RR.forEach(r => m[r.room_name] = (m[r.room_name] || 0) + 1); data = Object.entries(m) } else { const n = p == 'year' ? 12 : new Date(y, mo, 0).getDate(); data = Array.from({ length: n }, (_, i) => [p == 'year' ? MON[i] : i + 1, 0]); RR.forEach(r => data[(p == 'year' ? +r.check_in_date.slice(5, 7) : +r.check_in_date.slice(8)) - 1][1]++) }
    const rr = {}, roomBookings = {}, roomGuests = {};
    paid.forEach(r => rr[r.room_name] = (rr[r.room_name] || 0) + r.nights * r.rate_per_night);
    RR.forEach(r => { roomBookings[r.room_name] = (roomBookings[r.room_name] || 0) + 1; roomGuests[r.room_name] = (roomGuests[r.room_name] || 0) + (+r.guest_count || 0) });
    const rowsByRoom = Object.entries(roomBookings).sort((a, b) => b[1] - a[1]);
    const guestCount = RR.reduce((n, r) => n + (+r.guest_count || 0), 0);
    const avgGuests = RR.length ? (guestCount / RR.length).toFixed(1) : '0';
    $('#ro').innerHTML = `${stat('list', 'Reservations', RR.length)}${stat('users', 'Guests in bookings', guestCount)}${stat('check', 'Completed stays', cnt(RR, 'Completed'))}${stat('card', 'Projected revenue', money(rev))}
        <div class="n pad c8 report-chart"><h2>Reservations ${p == 'day' ? 'by room' : p == 'year' ? 'per month' : 'per day'}</h2>${bars(data)}</div>
        <div class="n pad c4 report-chart"><h2>Booking status</h2>${donutChart(ST.map(x => [x, cnt(RR, x)]))}</div>
        <div class="n pad c6 report-chart"><h2>Booking share by room</h2>${donutChart(rowsByRoom.slice(0, 6))}</div>
        <div class="n pad c6 report-chart"><h2>Revenue by room</h2>${hb(Object.entries(rr).sort((a,b)=>b[1]-a[1]).slice(0,7), money)}</div>
        <div class="n pad c6 report-chart"><h2>Guests by room</h2>${hb(Object.entries(roomGuests).sort((a,b)=>b[1]-a[1]).slice(0,7))}<small class="mut">${avgGuests} guests per booking on average</small></div>
        <div class="n pad c6 report-chart"><h2>Guest count ${p == 'day' ? 'by room' : p == 'year' ? 'per month' : 'per day'}</h2>${bars(p == 'day' ? Object.entries(roomGuests) : data.map(([label]) => [label, RR.filter(r => p == 'year' ? +r.check_in_date.slice(5,7) == MON.indexOf(label)+1 : +r.check_in_date.slice(8) == +label).reduce((n,r)=>n+(+r.guest_count||0),0)]))}</div>
        <div class="n pad c12 report-records"><div class="section-heading"><div><span class="dashboard-eyebrow">DETAIL</span><h2>Booking records</h2></div><small class="mut">${RR.length} records</small></div><div class="tw">${RR.length ? `<table><tr><th>#</th><th>Guest</th><th>Room</th><th>Stay</th><th>Guests</th><th>Status</th></tr>${RR.map(r => `<tr><td>${r.reservation_id}</td><td>${esc(r.full_name)}</td><td>${esc(r.room_name)}</td><td>${r.check_in_date} → ${r.check_out_date}</td><td>${r.guest_count}</td><td><span class="badge ${r.status}">${r.status}</span></td></tr>`).join('')}</table>` : '<p class="mut">No records for this period.</p>'}</div></div>`
}
function csv() { const l = [['ID', 'Guest', 'Room', 'Check-in', 'Check-out', 'Guests', 'Status'], ...RR.map(r => [r.reservation_id, r.full_name, r.room_name, r.check_in_date, r.check_out_date, r.guest_count, r.status])].map(a => a.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([l], { type: 'text/csv' })); a.download = 'mnb-report.csv'; a.click() }
/* ---------- profile & users ---------- */
V.profile = async () => { const p = await api('myprofile'); M().innerHTML = `<div class="n pad c4 profilecard"><div class="av big profileav" id="profileav">${p.photo ? `<img src="${esc(p.photo)}" alt="Profile photo">` : esc(p.full_name[0])}</div><label class="uploadbtn">Upload profile photo<input id="profilefile" type="file" accept="image/*" onchange="uploadProfile(this)"></label><h2>${esc(p.full_name)}</h2><small>${p.user_role} | member since ${p.created_at.slice(0, 10)}</small></div><div class="n pad c8"><h2>Edit profile</h2><div class="row"><label>Full name<input id="pn" value="${esc(p.full_name)}"></label><label>Phone<input id="pph" value="${esc(p.phone)}"></label><label>Email<input id="pe" value="${esc(p.email)}"></label></div><button class="btn" onclick="saveP()">Save changes</button></div><div class="n pad c12"><h2>Change password</h2><div class="row"><label>Current<input id="o1" type="password"></label><label>New (6+)<input id="o2" type="password"></label><label>Confirm new<input id="o3" type="password"></label></div><button class="btn" onclick="savePw()">Update password</button></div>` };
function uploadProfile(inp) { const f = inp.files[0]; if (!f) return; const im = new Image(); im.onload = () => { const s = Math.min(1, 700 / im.width), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); T(async () => { const r = await api('profilephoto', { photo: c.toDataURL('image/jpeg', .82) }); $('#profileav').innerHTML = `<img src="${esc(r.photo)}" alt="Profile photo">`; toast('Profile photo uploaded') }) }; im.src = URL.createObjectURL(f) }
async function saveP() { T(async () => { const r = await api('profile', { name: $('#pn').value, phone: $('#pph').value, email: $('#pe').value }); U = r.user; const who=$('#who'); if(who)who.textContent = U.full_name + ' · ' + U.user_role; toast('Profile updated'); go('profile') }) }
async function savePw() { if ($('#o2').value != $('#o3').value) return toast('Passwords do not match', 1); T(async () => { await api('password', { old: $('#o1').value, new: $('#o2').value }); toast('Password updated'); go('profile') }) }
const userRows = us => us.map(u => `<tr><td>${esc(u.full_name)}<br><small>@${esc(u.username)}</small></td><td>${esc(u.email)}</td><td><span class="badge">${u.user_role}</span></td><td>${u.user_id == U.user_id ? '' : `<button class="btn sm bad" onclick="delU(${u.user_id})">Delete</button>`}</td></tr>`).join('');
async function refreshUsers() { const us = await api('users'); if ($('#userrows')) $('#userrows').innerHTML = userRows(us) }
async function refreshProfile() { const p = await api('myprofile'), av = $('#profileav'); if (!av) return; av.innerHTML = p.photo ? `<img src="${esc(p.photo)}" alt="Profile photo">` : esc(p.full_name[0]); const card = document.querySelector('.profilecard'); if (card) { card.querySelector('h2').textContent = p.full_name; card.querySelector('small').textContent = `@${p.username} · ${p.user_role} · member since ${p.created_at.slice(0, 10)}` } }
V.users = async () => { const us = await api('users'); M().innerHTML = `<div class="n pad c12"><h2>Add staff / admin</h2><div class="row"><input id="uuser" autocomplete="username" maxlength="32" placeholder="Username"><input id="ufirst" autocomplete="given-name" maxlength="50" placeholder="First name"><input id="usurname" autocomplete="family-name" maxlength="50" placeholder="Surname"><input id="ue" type="email" placeholder="Email"><input id="up" type="password" placeholder="Password (6+)"><select id="ur"><option>Staff</option><option>Admin</option><option>Housekeeping</option></select><button class="btn" onclick="addU()">Add account</button></div></div><div class="n pad c12"><h2>All users</h2><div class="tw"><table><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr><tbody id="userrows">${userRows(us)}</tbody></table></div></div>` };
async function addU() {
    const button=$('#addUserButton');
    const originalText=button?.innerHTML || '';
    if(button){
        button.disabled=true;
        button.classList.add('is-loading');
        button.setAttribute('aria-busy','true');
        button.textContent='Creating account...';
    }
    try {
        await api('adduser', { username: $('#uuser').value, first_name: $('#ufirst').value, surname: $('#usurname').value, email: $('#ue').value, password: $('#up').value, role: $('#ur').value });
        toast('User added');
        go('users');
    } catch(error) {
        toast(error.message,1);
    } finally {
        if(button){
            button.disabled=false;
            button.classList.remove('is-loading');
            button.removeAttribute('aria-busy');
            button.innerHTML=originalText;
        }
    }
}
async function delU(id) { if (confirm('Delete this user?')) T(async () => { await api('deluser', { id }); go('users') }) }
/* ---------- guest account sections ---------- */
V.mine = async () => {
    const rs = keep(await api('mine'));
    const rows = rs.map(r => {
        const canPayDownpayment = r.status === 'Pending' && r.downpayment_deadline_at && !['Pending', 'Approved'].includes(r.downpayment_proof_status);
        const statusLabel = r.status === 'Pending' && r.downpayment_deadline_at ? 'On process' : r.status;
        const actions = `<div class="booking-actions"><button class="btn sm ghost" onclick="reservationInfo(${r.reservation_id})">View details</button><button class="btn sm ghost" onclick="receipt(${r.reservation_id})">Receipt & QR</button>${canPayDownpayment ? `<button class="btn sm" onclick="resumeDownpayment(${r.reservation_id})">Pay downpayment</button>` : r.status === 'Pending' && r.downpayment_proof_status === 'Pending' ? '<small class="mut">Downpayment proof awaiting review</small>' : ''}${['Pending', 'Confirmed'].includes(r.status) && r.payment_status == 'Unpaid' && !['Pending', 'Approved'].includes(r.downpayment_proof_status) ? `<button class="btn sm bad" onclick="cancelR(${r.reservation_id})">Cancel booking</button>` : ''}</div>`;
        return `<tr><td>#${r.reservation_id}</td><td><b>${esc(r.room_name)}</b></td><td>${r.check_in_date}<br><small>to ${r.check_out_date}</small></td><td>${r.guest_count}</td><td>${money(r.nights * r.rate_per_night)}</td><td><span class="badge ${r.payment_status}">${r.payment_status}</span><br><small>${money(r.amount_paid || 0)} paid</small>${r.downpayment_proof_status ? `<br><small>Proof: ${esc(r.downpayment_proof_status)}</small>` : ''}${r.status === 'Pending' && r.downpayment_deadline_at ? `<br><small>${tr('Pay by')}: ${esc(r.downpayment_deadline_at)}</small>` : ''}</td><td><span class="badge ${r.status}">${statusLabel}</span></td><td>${actions}</td></tr>`;
    }).join('');
    M().innerHTML = `<section class="n pad c12 guest-bookings"><header class="section-heading"><div><span class="dashboard-eyebrow">YOUR RESERVATIONS</span><h2>${tr('My Bookings')}</h2></div><button class="btn sm ghost" onclick="go('book')">${tr('Book a stay')}</button></header><div class="tw">${rs.length ? `<table class="booking-table guest-booking-table"><thead><tr><th>Booking ID</th><th>Room / cottage</th><th>Check-in / check-out</th><th>Guests</th><th>Total</th><th>Payment</th><th>Booking</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>` : '<div class="booking-empty"><p class="mut">No bookings yet.</p><button class="btn sm" onclick="go(&quot;book&quot;)">Explore stays</button></div>'}</div></section>`;
};
async function toggleFavorite(id) { await T(async () => { const r = await api('togglefavorite', { room: id }), b = $('#fav-' + id); if (b) b.textContent = r.saved ? '♥ Saved' : '♡ Save favorite'; toast(r.saved ? 'Added to favorites' : 'Removed from favorites') }) }
V.favs = async () => { const rs = await api('favorites'); M().innerHTML = `<div class="n pad c12"><h2>Favorite rooms & cottages</h2><p class="mut">Save rooms from the availability search to keep them here.</p></div>${rs.map(r => `<div class="n card c4">${rimg(r)}<h3>${esc(r.room_name)}</h3><small>${esc(r.category)} · up to ${r.capacity} guests</small><b>${money(r.rate_per_night)} / night</b><button class="btn sm ghost" onclick="toggleFavorite(${r.room_id});go('favs')">♥ Remove favorite</button><button class="btn sm" onclick="go('book')">Check availability</button></div>`).join('') || '<p class="n pad c12 mut">No favorites saved yet.</p>'}` };
V.payments = async () => { const d = await api('payments'), due = d.bookings.reduce((a, r) => a + Math.max(0, +r.total - (+r.amount_paid || 0)), 0), paid = d.bookings.reduce((a, r) => a + (+r.amount_paid || 0), 0); M().innerHTML = `<div class="n stat c6"><div class="ico">${ic('card')}</div><div><small>Amount paid</small><div class="big">${money(paid)}</div></div></div><div class="n stat c6"><div class="ico">${ic('clock')}</div><div><small>Remaining balance</small><div class="big">${money(due)}</div></div></div><div class="n pad c12"><h2>Unpaid and partially paid bookings</h2><div class="tw">${d.bookings.filter(r => r.payment_status != 'Paid').map(r => `<div class="paymentrow"><b>#${r.reservation_id} · ${esc(r.room_name)}</b><span>${r.check_in_date} to ${r.check_out_date}</span><span>${money(r.amount_paid)} paid of ${money(r.total)} · ${r.payment_status}</span><button class="btn sm ghost" onclick="paymentReceipt(${r.reservation_id})">Print statement</button></div>`).join('') || '<p class="mut">All bookings are paid in full.</p>'}</div></div><div class="n pad c12"><h2>Payment history</h2><div class="tw">${d.history.length ? `<table class="payment-table"><thead><tr><th>Date</th><th>Booking</th><th>Room</th><th>Method</th><th>Amount</th><th></th></tr></thead><tbody>${d.history.map(p => `<tr><td>${p.paid_at.slice(0, 16)}</td><td>#${p.reservation_id}</td><td>${esc(p.room_name)}</td><td>${esc(p.payment_method)}</td><td>${money(p.amount)}</td><td><button class="btn sm ghost" onclick="paymentReceipt(${p.reservation_id})">Print</button></td></tr>`).join('')}</tbody></table>` : '<p class="mut">No payments recorded yet. Payments are recorded by resort staff.</p>'}</div></div>` };
async function paymentReceipt(id) { const d = await api('payments'), r = d.bookings.find(x => x.reservation_id == id), ps = d.history.filter(x => x.reservation_id == id); if (!r) return; modal(`<div class="logo">MNB<span>Resort</span></div><h3>Payment statement · #${id}</h3><p>${esc(r.room_name)} · ${r.check_in_date} to ${r.check_out_date}</p><p>Total: <b>${money(r.total)}</b> · Paid: <b>${money(r.amount_paid)}</b> · Balance: <b>${money(Math.max(0, r.total - r.amount_paid))}</b></p><div class="tw"><table class="payment-table"><thead><tr><th>Date</th><th>Method</th><th>Amount</th></tr></thead><tbody>${ps.map(p => `<tr><td>${p.paid_at.slice(0, 16)}</td><td>${esc(p.payment_method)}</td><td>${money(p.amount)}</td></tr>`).join('') || '<tr><td colspan="3">No payments recorded</td></tr>'}</tbody></table></div><button class="btn" onclick="print()">Print / Save PDF</button>`) }
V.reviews = async () => { const d = await api('reviews'); M().innerHTML = `<div class="n pad c12"><h2>Reviews & ratings</h2><p class="mut">You can review a stay after it is completed.</p></div>${d.eligible.length ? `<div class="n pad c12"><h2>Write a review</h2><div class="row"><label>Completed booking<select id="rvbooking">${d.eligible.map(r => `<option value="${r.reservation_id}">#${r.reservation_id} · ${esc(r.room_name)} · ${r.check_out_date}</option>`).join('')}</select></label><label>Rating<select id="rvrating"><option value="5">★★★★★ · Excellent</option><option value="4">★★★★☆ · Good</option><option value="3">★★★☆☆ · Okay</option><option value="2">★★☆☆☆ · Poor</option><option value="1">★☆☆☆☆ · Bad</option></select></label></div><textarea id="rvtext" maxlength="1000" placeholder="Share your stay experience"></textarea><button class="btn" onclick="submitReview()">Post review</button></div>` : ''}<div class="n pad c12"><h2>Guest reviews</h2>${d.reviews.map(r => `<article class="review"><b>${esc(r.room_name)}</b><span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span><p>${esc(r.review_text)}</p><small>${esc(r.full_name)} · ${r.created_at.slice(0, 10)}</small></article>`).join('') || '<p class="mut">No reviews yet.</p>'}</div>` };
async function submitReview() { await T(async () => { await api('submitreview', { reservation_id: $('#rvbooking').value, rating: $('#rvrating').value, review: $('#rvtext').value }); toast('Thanks for sharing your review!'); go('reviews') }) }
V.notifications = async () => { const ns = await api('notifications'); await api('readnotifications'); NN = 0; $('#nb').innerHTML = ic('bell'); M().innerHTML = `<div class="n pad c12"><h2>Notifications</h2>${U.user_role != 'Guest' ? `<div class="announceform"><h3>Resort announcement</h3><div class="row"><input id="antitle" maxlength="120" placeholder="Announcement title"><input id="anbody" maxlength="500" placeholder="Message for all guests"><button class="btn" onclick="sendAnnouncement()">Send to guests</button></div></div>` : ''}${ns.map(n => `<article class="notification ${n.is_read ? '' : 'unread'}"><span class="badge">${esc(n.notification_type)}</span><div><b>${esc(n.title)}</b><p>${esc(n.message)}</p><small>${n.created_at.slice(0, 16)}</small></div>${n.reservation_id ? `<button class="btn sm ghost" onclick="go('mine')">View booking</button>` : ''}</article>`).join('') || '<p class="mut">You are all caught up.</p>'}</div>` };
async function sendAnnouncement() { await T(async () => { const r = await api('announce', { title: $('#antitle').value, message: $('#anbody').value }); toast(`Announcement sent to ${r.count} guests`); go('notifications') }) }
V.info = () => { M().innerHTML = `<div class="n hero c12"><h1>Welcome to MNB Resort</h1><p class="mut">Papaya, Nasugbu, Batangas</p><p>A relaxed coastal stay for families, couples, and groups.</p></div><div class="n pad c6"><h2>Amenities</h2><ul><li>Beach access and swimming</li><li>Guest rooms, family suites, cottages, and event space</li><li>Resort staff assistance during your stay</li></ul></div><div class="n pad c6"><h2>Guest guidelines</h2><ul><li>Bring your booking receipt and QR code for check-in.</li><li>Follow staff instructions and keep shared areas tidy.</li><li>Confirm special requests with resort staff before arrival.</li></ul></div><div class="n pad c6"><h2>Check-in & check-out</h2><p>Check-in and check-out dates are shown on your booking. Please coordinate your arrival time with the resort through Messages.</p></div><div class="n pad c6"><h2>Contact & location</h2><p>Papaya, Nasugbu, Batangas</p><button class="btn sm" onclick="go('msg')">Contact resort</button> <a class="btn sm ghost" target="_blank" rel="noopener" href="https://maps.google.com/?q=MNB+Resort+Papaya+Nasugbu+Batangas">Open map</a></div><div class="n pad c12"><h2>Frequently asked questions</h2><details><summary>How do I know my booking is confirmed?</summary><p>Check My Bookings and Notifications. Staff confirmation also sends a notification.</p></details><details><summary>Where is my QR code?</summary><p>Open Receipt & QR from My Bookings after your stay is confirmed.</p></details><details><summary>How do I pay?</summary><p>Contact resort staff. They record payments and the updated balance appears in Payments.</p></details><details><summary>Can I cancel a booking?</summary><p>Pending or confirmed unpaid bookings can be cancelled from My Bookings. Contact the resort for paid bookings.</p></details></div>` };
const profileView = V.profile; V.profile = async () => { const p = await api('myprofile'); M().innerHTML = `<div class="n pad c4 profilecard"><div class="av big profileav" id="profileav">${p.photo ? `<img src="${esc(p.photo)}" alt="Profile photo">` : esc(p.full_name[0])}</div><label class="uploadbtn">Upload profile photo<input id="profilefile" type="file" accept="image/*" onchange="uploadProfile(this)"></label><h2>${esc(p.full_name)}</h2><small>@${esc(p.username)} · ${esc(p.user_role)} · member since ${p.created_at.slice(0, 10)}</small><button class="btn ghost" onclick="logout()">Log out</button></div><div class="n pad c8"><h2>Edit profile</h2><div class="row"><label>Full name<input id="pn" value="${esc(p.full_name)}"></label><label>Phone<input id="pph" value="${esc(p.phone)}"></label><label>Email<input id="pe" value="${esc(p.email)}"></label><label>Address<input id="pa" value="${esc(p.address || '')}" maxlength="255"></label><label>Date of birth (optional)<input id="pdob" type="date" value="${esc(p.date_of_birth || '')}"></label></div><button class="btn" onclick="saveP()">Save changes</button></div><div class="n pad c12"><h2>Change password</h2><div class="row"><label>Current<input id="o1" type="password"></label><label>New (6+)<input id="o2" type="password"></label><label>Confirm new<input id="o3" type="password"></label></div><button class="btn" onclick="savePw()">Update password</button></div>` };
saveP = async () => { await T(async () => { const r = await api('profile', { name: $('#pn').value, phone: $('#pph').value, email: $('#pe').value, address: $('#pa').value, dob: $('#pdob').value || null }); U = r.user; const who=$('#who'); if(who)who.textContent = U.full_name + ' · ' + U.user_role; toast('Profile updated'); go('profile') }) };
const detailBase = reservationInfo; reservationInfo = id => { detailBase(id); const box = document.querySelector('.modal .mbox'), r = RS[id]; if (!box || !r) return; box.insertAdjacentHTML('beforeend', `<p class="payment-detail">Payment: <b>${esc(r.payment_status || 'Unpaid')}</b> · ${money(r.amount_paid || 0)} paid</p>${U.user_role != 'Guest' && r.status === 'Checked-In' && r.payment_status !== 'Paid' ? `<button class="btn sm" onclick="recordPaymentForm(${id})">Record payment</button>` : ''}`) };
function recordPaymentForm(id) { const r = RS[id]; if (!r || r.status !== 'Checked-In' || r.payment_status === 'Paid') return toast('Payment is available only for checked-in bookings with a balance.', 1); document.querySelectorAll('.modal').forEach(m => m.remove()); const total = r.nights * r.rate_per_night, remaining = Math.max(0, total - (+r.amount_paid || 0)), canUnpay = !(+r.amount_paid); modal(`<h3>Record payment · Booking #${id}</h3><p>Total: <b>${money(total)}</b> · Previously paid: <b>${money(r.amount_paid || 0)}</b></p><label>Payment status<select id="paystatus" onchange="paymentAmountMode(${remaining})"><option value="Paid" ${remaining<=0?'selected':''} ${remaining<=0?'disabled':''}>Paid</option><option value="Unpaid" ${remaining>0?'selected':''} ${canUnpay?'':'disabled'}>Unpaid</option></select></label><label>Amount received<input id="payamount" type="number" min="${remaining>0?'0.01':'0'}" max="${remaining}" step="0.01" value="${remaining.toFixed(2)}" ${remaining>0?'disabled':''}></label><label>Payment method<select id="paymethod"><option>Cash</option><option>Bank transfer</option><option>GCash</option><option>Card</option><option>Other</option></select></label><small id="payhint" class="mut">Choose Paid and enter the full remaining balance, or keep Unpaid.</small><button class="btn" onclick="recordPayment(${id})" ${remaining<=0&&!canUnpay?'disabled':''}>Save payment status</button>`) }
function paymentAmountMode(remaining){const paid=$('#paystatus').value==='Paid';$('#payamount').disabled=!paid;$('#payamount').min=paid?'0.01':'0';$('#payamount').value=paid?remaining.toFixed(2):'0';$('#payhint').textContent=paid?'Enter the full remaining balance. The receipt will show the payment and updated balance.':'Unpaid bookings stay at ₱0 paid.'}
async function recordPayment(id, button = document.activeElement) { const restoreButton = buttonLoading(button, 'Saving…'); try { await T(async () => { await api('recordpayment', { reservation_id: id, amount: $('#payamount').value, method: $('#paymethod').value, payment_status: $('#paystatus').value }); document.querySelector('.modal')?.remove(); toast('Payment status saved and receipt updated'); if(CUR==='res')await loadRes();else await refreshCurrentView() }) } finally { restoreButton() } }
/* ---------- admin workspace ---------- */
async function adminDashboard() {
    const performanceCharts = $('#admin-performance-charts');
    const d = await api('adminsummary'), all = await api('list');
    const pending = all.filter(r => r.status == 'Pending');
    const overdue = all.filter(r => r.checkout_overdue);
    const due = all.filter(r => ['Pending', 'Confirmed', 'Checked-In'].includes(r.status) && r.payment_status != 'Paid');
    const events = d.recent.map(x => `<div class="activityrow"><b>${esc(x.action)}</b><span>${esc(x.details)}</span><small>${esc(x.full_name || 'Deleted user')} · ${x.created_at.slice(0, 16)}</small></div>`).join('');
    const hr = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' })).getHours();
    const greet = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
    const occupancy = d.rooms ? Math.round(d.occupied / d.rooms * 100) : 0;
    const metric = (icon, title, value, note, featured = false) => `<div class="n stat c3 dashboard-kpi ${featured ? 'featured' : ''}"><div class="ico">${ic(icon)}</div><div><small>${title}</small><div class="big">${value}</div><small>${note}</small></div></div>`;
    M().innerHTML = `<div class="n hero c12 dashboard-welcome"><div class="dashboard-welcome-copy"><span class="dashboard-eyebrow">RESORT OVERVIEW</span><h1>${greet}, ${esc(U.full_name.split(' ')[0])}</h1><p class="mut">Key activity and performance at a glance.</p></div><div class="dashboard-welcome-side"><span class="dashboard-mascot" aria-hidden="true"></span><div class="dashboard-links"><button class="btn sm ghost" onclick="go('res')">Bookings</button><button class="btn sm ghost" onclick="go('rooms')">Inventory</button></div></div></div>
        ${overdue.length ? checkoutAlert(overdue) : ''}
        <div class="admin-kpis c12">
            ${metric('ticket', 'Total bookings', d.bookings, 'All recorded stays', true)}
            ${metric('card', 'Revenue received', money(d.revenue), 'Approved payments', true)}
            ${metric('clock', 'Awaiting approval', d.pending, `${d.pending_payments} payment proofs waiting`)}
            ${metric('bed', 'Room occupancy', `${occupancy}%`, `${d.occupied} of ${d.rooms} rooms in use`)}
        </div>
        <div id="admin-performance-charts" class="c12 dashboard-report-grid"></div>
        <div class="n pad c7 dashboard-panel"><div class="section-heading"><div><span class="dashboard-eyebrow">NEXT 7 DAYS</span><h2>Upcoming check-ins</h2></div><button class="btn sm ghost" onclick="go('res',{status:'Confirmed'})">View bookings</button></div>${d.upcoming.map(r => `<div class="adminlistrow"><b>#${r.reservation_id} · ${esc(r.full_name)}</b><span>${esc(r.room_name)} · ${r.check_in_date}</span></div>`).join('') || '<p class="mut">No check-ins scheduled in the next seven days.</p>'}</div>
        <div class="n pad c5 dashboard-panel"><div class="section-heading"><div><span class="dashboard-eyebrow">LIVE STATUS</span><h2>Room availability</h2></div><button class="btn sm ghost" onclick="go('availability')">Open calendar</button></div><div class="occupancy"><div><small>Available</small><b>${d.available}</b></div><div><small>Occupied</small><b>${d.occupied}</b></div><div><small>Total</small><b>${d.rooms}</b></div></div><div class="occupancy-meter"><i style="width:${occupancy}%"></i></div><p class="mut">${occupancy}% of bookable rooms are occupied.</p></div>
        <div class="n pad c12 dashboard-panel dashboard-bookings"><div class="section-heading"><div><span class="dashboard-eyebrow">NEEDS ATTENTION</span><h2>Pending booking approvals</h2></div><button class="btn sm ghost" onclick="go('res',{status:'Pending'})">All pending</button></div><div class="tw">${resTable(pending.slice(0, 3))}</div></div>
        <div class="n pad c6 dashboard-panel"><div class="section-heading"><div><span class="dashboard-eyebrow">COLLECTION</span><h2>Pending payments</h2></div><button class="btn sm ghost" onclick="go('paymentsAdmin',{filter:'pending'})">Review (${d.payment_proofs})</button></div>${due.slice(0, 4).map(r => `<div class="adminlistrow"><b>#${r.reservation_id} · ${esc(r.full_name)}</b><span>${esc(r.room_name)} · ${r.payment_status} · ${money(Math.max(0, r.nights * r.rate_per_night - (r.amount_paid || 0)))}</span><button class="btn sm ghost" onclick="reservationInfo(${r.reservation_id})">Details</button></div>`).join('') || '<p class="mut">No unpaid bookings.</p>'}</div>
        <div class="n pad c6 dashboard-panel"><div class="section-heading"><div><span class="dashboard-eyebrow">LATEST UPDATES</span><h2>Recent activity</h2></div><button class="btn sm ghost" onclick="go('activity')">Activity log</button></div>${events || '<p class="mut">User and staff actions will appear here.</p>'}</div>`;
    if (performanceCharts) $('#admin-performance-charts')?.replaceWith(performanceCharts);
}
V.paymentsAdmin = async (arg) => {
    const rows = await api('adminpayments'),
        filter = arg?.filter || 'all',
        shown = rows.filter(p => filter == 'pending' ? p.transaction_type == 'Payment' && p.status == 'Pending' : filter == 'refunds' ? p.transaction_type == 'Refund' : true);
    M().innerHTML = `<div class="n pad c12"><div class="row payment-header"><h2>Payment management</h2><select id="payfilter" onchange="go('paymentsAdmin',{filter:this.value})"><option value="all" ${filter == 'all' ? 'selected' : ''}>All transactions</option><option value="pending" ${filter == 'pending' ? 'selected' : ''}>Pending proofs</option><option value="refunds" ${filter == 'refunds' ? 'selected' : ''}>Refunds</option></select></div><p class="mut">Staff and administrators can review submitted downpayment and payment proofs. Approving a downpayment confirms its booking; rejecting it cancels the booking. Refunds remain an administrator action.</p><div class="tw"><table class="admin-table payment-admin-table"><colgroup><col><col><col><col><col><col><col></colgroup><thead><tr><th>Transaction</th><th>Customer / booking</th><th>Stay</th><th>Amount</th><th>Method</th><th>Status</th><th>Proof / actions</th></tr></thead><tbody>${shown.map(p => `<tr><td data-label="Transaction">#${p.payment_id}<br><small>${p.transaction_type} · ${esc(p.payment_kind||'Balance')}</small></td><td data-label="Customer / booking">${esc(p.full_name)}<br><small>Booking #${p.reservation_id}</small></td><td data-label="Stay">${p.check_in_date} to ${p.check_out_date}<br><small>${esc(p.room_name)}</small></td><td data-label="Amount">${money(p.amount)}</td><td data-label="Method">${esc(p.payment_method)}</td><td data-label="Status"><span class="badge ${p.status}">${p.status}</span></td><td class="acts" data-label="Proof / actions">${p.proof ? `<button class="btn sm ghost" onclick="viewPaymentProof(${p.payment_id})">View proof</button>` : ''}${p.status == 'Pending' ? `<button class="btn sm" onclick="paymentDecision(${p.payment_id},'Approved')">Approve</button><button class="btn sm bad" onclick="paymentDecision(${p.payment_id},'Rejected')">Reject</button>` : ''}${U.user_role==='Admin'&&p.transaction_type == 'Payment'&&p.payment_kind!=='Downpayment'&&p.status == 'Approved' ? `<button class="btn sm ghost" onclick="refundForm(${p.payment_id},${p.reservation_id},${p.amount})">Refund</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="7">No transactions in this view.</td></tr>'}</tbody></table></div></div>`;
};
function viewPaymentProof(id) { const p = window.ADMIN_PAYMENTS?.find(x => x.payment_id == id); if (!p) return; modal(`<h3>Payment proof · #${id}</h3>${p.proof ? `<img class="proofimage" src="${esc(p.proof)}" alt="Uploaded payment proof">` : '<p>No proof attached.</p>'}`) }
async function paymentDecision(id, status) {
    const payment = (window.ADMIN_PAYMENTS || []).find(p => p.payment_id == id),
        isDownpayment = payment?.transaction_type === 'Payment' && payment?.payment_kind === 'Downpayment',
        cancelsBooking = isDownpayment && payment?.booking_status === 'Pending';
    if (status === 'Rejected' && cancelsBooking && !confirm(`Rejecting this proof will cancel booking #${payment.reservation_id}. Continue?`)) return;
    const restoreButton = buttonLoading(document.activeElement, 'Updating…');
    try { await T(async () => {
        await api('reviewpayment', { id, status });
        auditRefresh('Payment ' + status, `Transaction #${id}`);
        if (isDownpayment && status === 'Approved') toast('Downpayment approved; booking confirmed.');
        else if (cancelsBooking && status === 'Rejected') toast('Downpayment rejected; booking cancelled.');
        PAGE_ARG = { filter: status == 'Approved' ? 'all' : 'pending' };
        await refreshCurrentView();
    }) } finally { restoreButton() }
}
function refundForm(payment_id, reservation_id, amount) { modal(`<h3>Request refund</h3><p>Payment #${payment_id} · Booking #${reservation_id}</p><label>Refund amount<input id="refundamount" type="number" min="0.01" max="${amount}" step="0.01" value="${amount}"></label><button class="btn" onclick="createRefund(${payment_id})">Create pending refund</button>`) }
async function createRefund(payment_id) { await T(async () => { await api('createrefund', { payment_id, amount: $('#refundamount').value }); document.querySelector('.modal')?.remove(); toast('Refund added to admin approval queue'); go('paymentsAdmin', { filter: 'refunds' }) }) }
async function auditRefresh() { if (CUR == 'home') await V.home(); else if (CUR == 'activity') await refreshActivity() }
function packageForm(id) { const p = (window.PACKAGES || []).find(x => x.package_id == id) || { item_type: 'Package', name: '', description: '', price: 0 }; modal(`<h3>${id ? 'Edit' : 'Add'} package or add-on</h3><label>Type<select id="pktype"><option ${p.item_type == 'Package' ? 'selected' : ''}>Package</option><option ${p.item_type == 'Add-on' ? 'selected' : ''}>Add-on</option></select></label><label>Name<input id="pkname" maxlength="100" required value="${esc(p.name)}"></label><label>Description<textarea id="pkdesc" maxlength="500">${esc(p.description)}</textarea></label><label>Price<input type="number" min="0" step="0.01" id="pkprice" value="${p.price}"></label><button type="button" class="btn" onclick="savePackage(${id || 0})">Save</button>`) }
async function savePackage(id) { await T(async () => { await api('savepackage', { id, type: $('#pktype').value, name: $('#pkname').value, description: $('#pkdesc').value, price: $('#pkprice').value }); document.querySelector('.modal')?.remove(); go('packages') }) }
async function packageActive(id, active) { await T(async () => { await api('packageactive', { id, active }); go('packages') }) }
async function packageArchive(id, archived, button) { if (archived && !confirm('Move this item to Archived? You can restore it later.')) return; const restoreButton = buttonLoading(button, archived ? 'Archiving...' : 'Restoring...'); try { await T(async () => { await api('packagearchive', { id, archived }); toast(archived ? 'Item archived' : 'Item restored'); await V.packages() }) } finally { restoreButton() } }
async function packageDelete(id, button) { if (!confirm('Permanently delete this archived item? This cannot be undone.')) return; const restoreButton = buttonLoading(button, 'Deleting...'); try { await T(async () => { await api('deletepackage', { id }); toast('Item permanently deleted'); await V.packages() }) } finally { restoreButton() } }
V.reviewsAdmin = async () => { const d = await api('reviews'); M().innerHTML = `<div class="n pad c12"><h2>Reviews & ratings</h2><div class="tw">${d.reviews.map(r => `<article class="review"><b>${esc(r.room_name)}</b><span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span><p>${esc(r.review_text)}</p><small>${esc(r.full_name)} · Booking #${r.reservation_id} · ${r.created_at.slice(0, 10)}</small>${r.admin_reply ? `<p><b>Resort reply:</b> ${esc(r.admin_reply)}</p>` : ''}<div class="row"><button class="btn sm ghost" onclick="replyReview(${r.review_id})">Reply</button><button class="btn sm ${r.is_hidden ? '' : 'bad'}" onclick="reviewAction(${r.review_id},'${r.is_hidden ? 'show' : 'hide'}')">${r.is_hidden ? 'Show review' : 'Hide review'}</button></div></article>`).join('') || '<p class="mut">No reviews to moderate.</p>'}</div></div>` };
function replyReview(id) { modal(`<h3>Reply to review #${id}</h3><textarea id="reviewreply" maxlength="1000" placeholder="Write a response from MNB Resort"></textarea><button class="btn" onclick="reviewAction(${id},'reply')">Post reply</button>`) }
async function reviewAction(id, action) { await T(async () => { await api('reviewaction', { id, action, reply: $('#reviewreply')?.value || '' }); document.querySelector('.modal')?.remove(); go('reviewsAdmin') }) }
V.settings = async () => {
    const s = await api('settings');
    M().innerHTML = `<div class="n pad c12 settings-page"><h2>${tr('Resort settings')}</h2><p class="mut">These details are shown to guests and used by staff.</p><div class="row settingsgrid"><label>${tr('Resort name')}<input id="set_name" value="${esc(s.resort_name)}"></label><label>${tr('Logo image URL')}<input id="set_logo" value="${esc(s.resort_logo || '')}"></label><label>${tr('Contact number')}<input id="set_phone" value="${esc(s.contact_number)}"></label><label>${tr('Contact email')}<input id="set_email" value="${esc(s.contact_email)}"></label><label>${tr('Address')}<input id="set_address" value="${esc(s.address)}"></label><label>${tr('Check-in time')}<input type="time" id="set_in" value="${esc(s.check_in_time)}"></label><label>${tr('Check-out time')}<input type="time" id="set_out" value="${esc(s.check_out_time)}"></label><label>${tr('Payment methods')}<input id="set_methods" value="${esc(s.payment_methods)}"></label></div><h3>${tr('GCash downpayment')}</h3><div class="row settingsgrid"><label>${tr('Downpayment (%)')}<input type="number" id="set_downpayment_percent" min="1" max="100" step="1" value="${esc(s.downpayment_percent)}"></label><label>${tr('Deadline after booking (hours)')}<input type="number" id="set_downpayment_hours" min="1" max="168" step="1" value="${esc(s.downpayment_deadline_hours)}"></label><label>${tr('GCash account name')}<input id="set_gcash_name" maxlength="100" value="${esc(s.gcash_account_name)}"></label><label>${tr('GCash number')}<input id="set_gcash_number" maxlength="30" value="${esc(s.gcash_account_number)}"></label></div><div class="gcash-qr-settings"><label>GCash QR image<input id="set_gcash_qr" type="file" accept="image/jpeg,image/png,image/webp" onchange="previewGcashQr(this)"></label><div class="gcash-qr-settings-options"><div id="gcashQrPreview" class="gcash-admin-qr-preview">${s.gcash_qr_url ? `<img src="${esc(s.gcash_qr_url)}" alt="Current GCash QR code">` : '<span class="mut">No QR image uploaded yet.</span>'}</div><label class="gcash-qr-remove"><input id="set_gcash_qr_remove" type="checkbox" ${s.gcash_qr_url ? '' : 'disabled'} onchange="toggleGcashQrRemoval(this)"> Remove QR image</label></div><small class="mut">Upload a JPEG, PNG, or WebP image under 3 MB. Guests will see it during payment.</small></div><input id="set_gcash_qr_url" type="hidden" data-original="${esc(s.gcash_qr_url || '')}" value="${esc(s.gcash_qr_url || '')}"><label>Cancellation policy<textarea id="set_cancel">${esc(s.cancellation_policy)}</textarea></label><button type="button" class="btn" onclick="saveSettings()">${tr('Save settings')}</button></div>`;
};
function previewGcashQr(input) { const file = input.files?.[0], preview = $('#gcashQrPreview'); if (!preview || !file) return; const image = document.createElement('img'); image.alt = 'GCash QR preview'; image.src = URL.createObjectURL(file); preview.replaceChildren(image); const remove = $('#set_gcash_qr_remove'); if (remove) { remove.checked = false; remove.disabled = false } }
function toggleGcashQrRemoval(input) { const url = $('#set_gcash_qr_url'), file = $('#set_gcash_qr'), preview = $('#gcashQrPreview'); if (!url || !file || !preview) return; if (input.checked) { url.value = ''; file.value = ''; preview.innerHTML = '<span class="mut">No QR image uploaded yet.</span>' } else { url.value = url.dataset.original || ''; preview.innerHTML = url.value ? `<img src="${esc(url.value)}" alt="Current GCash QR code">` : '<span class="mut">No QR image uploaded yet.</span>'; input.disabled = !url.value && !file.files.length } }
async function saveSettings() { await T(async () => { const qrInput = $('#set_gcash_qr'), qrFile = qrInput.files[0]; if (qrFile && (!['image/jpeg', 'image/png', 'image/webp'].includes(qrFile.type) || qrFile.size > 3e6)) throw new Error('Choose a JPEG, PNG, or WebP QR image under 3 MB.'); const qrImage = qrFile ? await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(qrFile) }) : ''; await api('savesettings', { resort_name: $('#set_name').value, resort_logo: $('#set_logo').value, contact_number: $('#set_phone').value, contact_email: $('#set_email').value, address: $('#set_address').value, check_in_time: $('#set_in').value, check_out_time: $('#set_out').value, payment_methods: $('#set_methods').value, cancellation_policy: $('#set_cancel').value, downpayment_percent: $('#set_downpayment_percent').value, downpayment_deadline_hours: $('#set_downpayment_hours').value, gcash_account_name: $('#set_gcash_name').value, gcash_account_number: $('#set_gcash_number').value, gcash_qr_url: $('#set_gcash_qr_remove').checked ? '' : $('#set_gcash_qr_url').value, gcash_qr_image: qrImage }); toast('Settings saved'); go('settings') }) }
function activityRows(rows) { return rows.map(x => `<tr><td>${x.created_at.slice(0, 16)}</td><td>${esc(x.full_name || 'Deleted user')} · ${esc(x.user_role || 'Unknown')}</td><td>${esc(x.action)}</td><td>${esc(x.details)}</td></tr>`).join('') || '<tr><td colspan="4">No activity recorded yet.</td></tr>' }
async function refreshActivity() { const rows = await api('activity'), body = $('#activityrows'); if (body) body.innerHTML = activityRows(rows) }
V.activity = async () => { const rows = await api('activity'); M().innerHTML = `<div class="n pad c12"><h2>Activity log</h2><div class="tw"><table><thead><tr><th>Date / time</th><th>User · role</th><th>Action</th><th>Details</th></tr></thead><tbody id="activityrows">${activityRows(rows)}</tbody></table></div></div>` };
V.housekeeping = async () => {
    const d = await api('housekeepingdashboard');
    const statusCount = status => d.rooms.filter(r => r.operational_status == status).length;
    M().innerHTML = `<section class="n pad c12 housekeeping-page"><header class="inventory-heading"><div><span class="dashboard-eyebrow">OPERATIONS</span><h2>Housekeeping management</h2><p class="mut">Real-time cleaning, inspection, and room readiness.</p></div>${U.user_role=='Admin'?'<div class="row"><button class="btn sm ghost" onclick="housekeepingExportReport()">Export report</button><button class="btn sm" onclick="housekeepingCreateForm()">Create task</button></div>':''}</header></section>
    ${stat('rooms','Available rooms',statusCount('Available'))}${stat('users','Occupied rooms',statusCount('Occupied'))}${stat('clock','Dirty rooms',statusCount('Dirty'))}${stat('rooms','Under maintenance',statusCount('Under Maintenance'))}
    ${stat('scan','Cleaning now',statusCount('Cleaning'))}${stat('clock','Pending tasks',d.tasks.filter(t=>!['Approved','Cancelled','Completed','Rejected'].includes(t.status)).length)}${stat('check','Completed tasks',d.tasks.filter(t=>t.status=='Approved'||t.status=='Completed').length)}${stat('clock','Awaiting inspection',d.tasks.filter(t=>t.status=='Awaiting Inspection').length)}
    <div class="n pad c12"><div class="section-heading"><div><h2>Room status overview</h2></div></div><div class="housekeeping-room-grid">${d.rooms.map(r=>`<article class="housekeeping-room-card" role="button" tabindex="0" onclick="housekeepingRoomProgress(${r.room_id})" onkeydown="if(event.key==='Enter'||event.key===' ')housekeepingRoomProgress(${r.room_id})" title="View ${esc(r.room_name)} housekeeping progress"><b>${esc(r.room_name)}</b><small>${esc(r.category||'Room')}</small><label class="housekeeping-status-control" onclick="event.stopPropagation()"><span>Status</span><select aria-label="${esc(r.room_name)} status" data-previous-status="${esc(r.operational_status)}" onchange="changeHousekeepingRoomStatus(${r.room_id},this.value,this)">${['Available','Occupied','Dirty','Cleaning','Under Inspection','Under Maintenance'].map(status=>`<option ${r.operational_status==status?'selected':''}>${status}</option>`).join('')}</select></label></article>`).join('')||'<p class="mut">No rooms available.</p>'}</div></div>
    <div class="n pad c8"><div class="section-heading"><h2>Housekeeping tasks</h2></div><div class="tw"><table><thead><tr><th>Task</th><th>Room</th><th>Staff</th><th>Priority</th><th>Status</th><th>Deadline</th><th></th></tr></thead><tbody>${d.tasks.map(t=>`<tr><td>#${esc(t.task_code)}<br><small>${esc(t.task_category)}</small></td><td>${esc(t.room_name)}</td><td>${esc(t.staff_name||'Unassigned')}</td><td><span class="badge ${t.priority}">${esc(t.priority)}</span></td><td><span class="badge ${t.status.replaceAll(' ','-')}">${esc(t.status)}</span></td><td>${esc(t.expected_completion_at||'-')}</td><td class="acts">${housekeepingTaskActions(t)}</td></tr>`).join('')||'<tr><td colspan="7">No housekeeping tasks.</td></tr>'}</tbody></table></div></div>
    ${U.user_role=='Admin'?`<div class="n pad c4"><h2>Staff activity</h2>${d.staff.map(s=>`<div class="housekeeping-staff-row"><b>${esc(s.full_name)}</b><small>${s.assigned_tasks||0} assigned · ${s.completed_tasks||0} completed · ${s.pending_tasks||0} pending</small></div>`).join('')||'<p class="mut">No housekeeping staff accounts.</p>'}</div>`:''}
    <div class="n pad c12"><h2>Recent housekeeping activity</h2><div class="tw"><table><tr><th>Time</th><th>User</th><th>Room</th><th>Action</th><th>Details</th></tr>${d.activity.map(a=>`<tr><td>${a.created_at.slice(0,16)}</td><td>${esc(a.full_name||'System')}</td><td>${esc(a.room_name||'-')}</td><td>${esc(a.action)}</td><td>${esc(a.description)}</td></tr>`).join('')||'<tr><td colspan="5">No housekeeping activity yet.</td></tr>'}</table></div></div>`;
};
V.housekeepingTasks = async () => {
    const d = await api('housekeepingdashboard');
    const tasks = d.tasks.filter(t => U.user_role !== 'Housekeeping' || +t.assigned_staff_id == +U.user_id);
    M().innerHTML = `<section class="n pad c12 housekeeping-page"><header class="inventory-heading"><div><span class="dashboard-eyebrow">MY WORKLOAD</span><h2>My cleaning tasks</h2><p class="mut">View and update only the tasks assigned to you.</p></div></header>
    <div class="n pad c12"><div class="tw"><table><thead><tr><th>Task</th><th>Room</th><th>Category</th><th>Priority</th><th>Status</th><th>Deadline</th><th>Action</th></tr></thead><tbody>${tasks.map(t=>`<tr><td>#${esc(t.task_code)}</td><td><b>${esc(t.room_name)}</b></td><td>${esc(t.task_category)}</td><td><span class="badge ${t.priority}">${esc(t.priority)}</span></td><td><span class="badge ${t.status.replaceAll(' ','-')}">${esc(t.status)}</span></td><td>${esc(t.expected_completion_at||'-')}</td><td class="acts">${housekeepingTaskActions(t)}</td></tr>`).join('')||'<tr><td colspan="7">No cleaning tasks assigned.</td></tr>'}</tbody></table></div></div></section>`;
};
function housekeepingTaskActions(t) {
    if (U.user_role=='Housekeeping') {
        if(t.status=='Assigned') return '<button class="btn sm" onclick="housekeepingAction('+t.id+',\'Accept\')">Accept</button>';
        if(t.status=='Accepted') return '<button class="btn sm" onclick="housekeepingAction('+t.id+',\'Start\')">Start cleaning</button>';
        if(t.status=='In Progress') return '<div class="row"><button class="btn sm ghost" onclick="housekeepingAction('+t.id+',\'Pause\')">Pause</button><button class="btn sm" onclick="housekeepingCompleteForm('+t.id+')">Complete</button></div>';
        if(t.status=='Paused') return '<button class="btn sm" onclick="housekeepingAction('+t.id+',\'Resume\')">Resume</button>';
    }
    if(U.user_role=='Admin'&&t.status=='Awaiting Inspection') return '<button class="btn sm" onclick="housekeepingInspectForm('+t.id+')">Inspect</button>';
    if(U.user_role=='Admin') return '<button class="btn sm ghost" onclick="housekeepingReassignForm('+t.id+')">Reassign</button>';
    return '';
}
async function housekeepingAction(id,action,extra={},button=document.activeElement) { const restoreButton = buttonLoading(button, 'Updating…'); try { await T(async()=>{await api('housekeepingaction',{task_id:id,action,...extra});toast(action=='Complete'?'Cleaning submitted for inspection':'Housekeeping task updated');await refreshCurrentView()}) } finally { restoreButton() } }
function housekeepingCompleteForm(id) { modal(`<h3>Complete cleaning</h3><label>Cleaning notes<textarea id="hknotes" maxlength="1000"></textarea></label><button class="btn" onclick="housekeepingAction(${id},'Complete',{cleaning_notes:$('#hknotes').value},this)">Submit for inspection</button>`); }
async function housekeepingExportReport() {
    await T(async()=>{
        const r=await api('housekeepingreport',{from:today(-30),to:today()});
        const rows=[['Date','Completed tasks','Approved','Rejected'],...r.daily.map(x=>[x.report_date,x.completed_tasks,x.approved_tasks,x.rejected_tasks])];
        const csv=rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
        const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='housekeeping-report.csv';a.click();URL.revokeObjectURL(a.href);
    });
}
function housekeepingCreateForm() {
    api('housekeepingstaff').then(staff=>{
        api('rooms').then(rooms=>{
            modal(`<h3>Create housekeeping task</h3><label>Room<select id="hkroom">${rooms.filter(r=>r.is_archived==0).map(r=>`<option value="${r.room_id}">${esc(r.room_name)} · ${esc(r.operational_status||'')}</option>`).join('')}</select></label><label>Staff<select id="hkstaff"><option value="0">Leave unassigned</option>${staff.map(s=>`<option value="${s.user_id}">${esc(s.full_name)}</option>`).join('')}</select></label><label>Category<select id="hkcategory"><option>Regular Room Cleaning</option><option>Deep Cleaning</option><option>Post-Checkout Cleaning</option><option>Bathroom Cleaning</option><option>Linen and Bed Replacement</option><option>Amenity Replenishment</option><option>Room Inspection</option><option>Special Cleaning Request</option></select></label><label>Priority<select id="hkpriority"><option>Low</option><option selected>Normal</option><option>High</option><option>Urgent</option></select></label><label>Expected completion<input id="hkexpected" type="datetime-local"></label><label>Description<textarea id="hkdescription" maxlength="500"></textarea></label><button class="btn" onclick="createHousekeepingTask(this)">Create task</button>`);
        });
    }).catch(e=>toast(e.message,1));
}
async function createHousekeepingTask(button) { const restoreButton = buttonLoading(button, 'Creating…'); try { await T(async()=>{await api('housekeepingcreate',{room_id:$('#hkroom').value,assigned_staff_id:$('#hkstaff').value,task_category:$('#hkcategory').value,priority:$('#hkpriority').value,expected_completion_at:$('#hkexpected').value,description:$('#hkdescription').value});document.querySelector('.modal')?.remove();toast('Housekeeping task created');await refreshCurrentView()}) } finally { restoreButton() } }
function housekeepingReassignForm(id) { api('housekeepingstaff').then(staff=>modal(`<h3>Reassign task #${id}</h3><label>Housekeeping staff<select id="hkreassign">${staff.map(s=>`<option value="${s.user_id}">${esc(s.full_name)}</option>`).join('')}</select></label><button class="btn" onclick="housekeepingAction(${id},'Reassign',{assigned_staff_id:$('#hkreassign').value},this)">Reassign task</button>`)).catch(e=>toast(e.message,1)) }
function housekeepingMaintenance(id,action) { modal(`<h3>${action=='Start'?'Place room under maintenance':'Clear room maintenance'}</h3><label>Maintenance notes<textarea id="hkmaintenance" maxlength="500"></textarea></label><button class="btn" onclick="saveHousekeepingMaintenance(${id},'${action}',this)">${action=='Start'?'Start maintenance':'Complete maintenance'}</button>`); }
async function saveHousekeepingMaintenance(id,action,button=document.activeElement) { const restoreButton = buttonLoading(button, 'Saving…'); try { await T(async()=>{await api('housekeepingmaintenance',{room_id:id,action,notes:$('#hkmaintenance').value});document.querySelector('.modal')?.remove();toast(action=='Start'?'Room placed under maintenance':'Maintenance cleared');await refreshCurrentView()}) } finally { restoreButton() } }
async function changeHousekeepingRoomStatus(id,status,roomSelect) {
    const previousStatus = roomSelect?.dataset.previousStatus;
    if (roomSelect) {
        roomSelect.disabled = true;
        roomSelect.classList.add('is-loading');
    }
    try {
        const result = await api('housekeepingsetstatus',{room_id:id,status});
        toast(result.status==='Available'?'Room marked Available':'Room status updated');
        if (roomSelect) roomSelect.dataset.previousStatus = result.status;
        await refreshCurrentView();
    } catch (error) {
        console.error('Could not update room status:', error);
        toast(error.message,1);
        if (roomSelect) roomSelect.value = previousStatus || roomSelect.value;
    } finally {
        if (roomSelect?.isConnected) {
            roomSelect.disabled = false;
            roomSelect.classList.remove('is-loading');
        }
    }
}
function housekeepingRoomProgress(id) {
    api('housekeepingdashboard').then(d=>{
        const room=d.rooms.find(r=>r.room_id==id);
        if(!room)return toast('Room not found.',1);
        const stages=[
            {key:'Dirty',label:'Dirty',detail:'Checkout complete'},
            {key:'Cleaning',label:'Cleaning',detail:'Staff working'},
            {key:'Under Inspection',label:'Under Inspection',detail:'Manager review'},
            {key:'Available',label:'Available',detail:'Ready for guests'}
        ];
        let active=stages.findIndex(s=>s.key===room.operational_status);
        if(room.operational_status==='Occupied')active=-1;
        if(room.operational_status==='Under Maintenance')active=-2;
        const statusIndex=active>=0?active:active===-2?stages.length:0;
        const stageHtml=room.operational_status==='Under Maintenance'
            ? `<div class="housekeeping-track-maintenance"><span>${ic('clock')}</span><b>Under maintenance</b><small>Maintenance or repair is currently in progress</small></div>`
            : room.operational_status==='Occupied'
            ? `<div class="housekeeping-track-maintenance occupied"><span>${ic('bed')}</span><b>Occupied</b><small>The room is currently assigned to a checked-in guest</small></div>`
            : `<div class="housekeeping-track">${stages.map((stage,index)=>`<div class="housekeeping-track-step ${index<statusIndex?'done':''} ${index===statusIndex?'current':''}" data-stage="${esc(stage.key)}"><span>${index<statusIndex?'✓':ic(index===1?'rooms':index===2?'scan':index===3?'check':'clock')}</span><b>${esc(stage.label)}</b><small>${esc(stage.detail)}</small></div>`).join('')}</div>`;
        modal(`<div class="housekeeping-progress-modal"><header><div><span class="dashboard-eyebrow">ROOM TRACKING</span><h3>${esc(room.room_name)}</h3></div><div class="housekeeping-progress-header-actions"><span class="badge">${esc(room.operational_status)}</span><button type="button" class="housekeeping-progress-close" onclick="this.closest('.modal').remove()" aria-label="Close">×</button></div></header>${stageHtml}</div>`,false);
    }).catch(e=>toast(e.message,1));
}
function housekeepingInspectForm(id) { api('housekeepingdashboard').then(d=>{const items=d.checklist||[];modal(`<div class="housekeeping-inspection-modal"><header><div><span class="dashboard-eyebrow">ROOM INSPECTION</span><h3>Inspection details</h3></div><button type="button" class="housekeeping-progress-close" onclick="this.closest('.modal').remove()" aria-label="Close">×</button></header><label>Decision<select id="hkdecision"><option>Approved</option><option>Rejected</option></select></label><div class="housekeeping-checklist">${items.map(i=>`<div class="housekeeping-check-row"><b><small>${esc(i.category)}</small>${esc(i.item_name)}</b><select data-check-item="${i.id}"><option value="Passed">Passed</option><option value="Failed">Failed</option></select></div>`).join('')}</div><div class="housekeeping-inspection-fields"><label>Inspection notes<textarea id="hkinspectionnotes" maxlength="1000"></textarea></label><label>Rejection reason<textarea id="hkrejection" maxlength="500"></textarea></label></div><button class="btn" onclick="submitHousekeepingInspection(${id})">Save inspection</button></div>`,false)}).catch(e=>toast(e.message,1)) }
async function submitHousekeepingInspection(id,button=document.activeElement) { const restoreButton=buttonLoading(button,'Saving…');try{await T(async()=>{const results=[...document.querySelectorAll('[data-check-item]')].map(s=>({item_id:s.dataset.checkItem,result:s.value}));await api('housekeepinginspect',{task_id:id,decision:$('#hkdecision').value,inspection_notes:$('#hkinspectionnotes').value,rejection_reason:$('#hkrejection').value,results});document.querySelector('.modal')?.remove();toast('Inspection saved');await refreshCurrentView()})}finally{restoreButton()} }
const oldUsersView = V.users; V.users = async () => {
    const us = await api('users'), customers = us.filter(x => x.user_role == 'Guest'), housekeeping = us.filter(x => x.user_role == 'Housekeeping'), staffAccounts = us.filter(x => x.user_role == 'Staff');
    M().innerHTML = `<div class="n pad c12"><h2>Create staff or housekeeping account</h2><p class="mut">Only the administrator can create operational accounts.</p><div class="row"><input id="uuser" autocomplete="username" maxlength="32" placeholder="Username"><input id="ufirst" autocomplete="given-name" maxlength="50" placeholder="First name"><input id="usurname" autocomplete="family-name" maxlength="50" placeholder="Surname"><input id="ue" type="email" placeholder="Email"><input id="up" type="password" placeholder="Password (6+)"><select id="ur"><option>Housekeeping</option><option>Staff</option><option>Admin</option></select><button class="btn" id="addUserButton" onclick="addU()">Create account</button></div></div>
    <div class="account-management-grid c12"><section class="n pad"><div class="section-heading"><div><span class="dashboard-eyebrow">OPERATIONS</span><h2>Staff accounts</h2></div><span class="account-count">${staffAccounts.length}</span></div><p class="mut">Reservation and guest service access.</p><div class="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Username</th><th>Account</th><th></th></tr></thead><tbody>${staffAccounts.map(u => `<tr><td>${esc(u.full_name)}</td><td>${esc(u.email)}</td><td>@${esc(u.username)}</td><td><span class="badge ${u.is_active ? 'Confirmed' : 'Cancelled'}">${u.is_active ? 'Active' : 'Inactive'}</span></td><td class="acts"><button class="btn sm ${u.is_active ? 'bad' : ''}" onclick="customerActive(${u.user_id},${u.is_active ? 0 : 1})">${u.is_active ? 'Deactivate' : 'Activate'}</button></td></tr>`).join('') || '<tr><td colspan="5">No staff accounts yet.</td></tr>'}</tbody></table></div></section>
    <section class="n pad"><div class="section-heading"><div><span class="dashboard-eyebrow">ROOM OPERATIONS</span><h2>Housekeeping accounts</h2></div><span class="account-count">${housekeeping.length}</span></div><p class="mut">Cleaning and room readiness access.</p><div class="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Username</th><th>Account</th><th></th></tr></thead><tbody>${housekeeping.map(u => `<tr><td>${esc(u.full_name)}</td><td>${esc(u.email)}</td><td>@${esc(u.username)}</td><td><span class="badge ${u.is_active ? 'Confirmed' : 'Cancelled'}">${u.is_active ? 'Active' : 'Inactive'}</span></td><td class="acts"><button class="btn sm ${u.is_active ? 'bad' : ''}" onclick="customerActive(${u.user_id},${u.is_active ? 0 : 1})">${u.is_active ? 'Deactivate' : 'Activate'}</button></td></tr>`).join('') || '<tr><td colspan="5">No housekeeping accounts yet.</td></tr>'}</tbody></table></div></section></div>
    <div class="n pad c12"><h2>Users & customers</h2><input id="usersearch" placeholder="Search name, username, or email" oninput="filterAdminUsers()"><div class="tw"><table id="admUsers"><thead><tr><th>Customer</th><th>Email / phone</th><th>Bookings</th><th>Completed</th><th>Cancelled</th><th>Total paid</th><th>Account</th><th></th></tr></thead><tbody>${customers.map(u => `<tr data-search="${esc((u.full_name + ' ' + u.username + ' ' + u.email).toLowerCase())}"><td><div class="admin-user-cell"><span class="admin-user-avatar">${u.profile_photo ? `<img src="${esc(u.profile_photo)}" alt="${esc(u.full_name)}">` : esc((u.full_name || '?')[0])}</span><span>${esc(u.full_name)}<br><small>@${esc(u.username)}</small></span></div></td><td>${esc(u.email)}<br><small>${esc(u.phone || '')}</small></td><td>${u.bookings}</td><td>${u.completed}</td><td>${u.cancelled}</td><td>${money(u.spent)}</td><td><span class="badge ${u.is_active ? 'Confirmed' : 'Cancelled'}">${u.is_active ? 'Active' : 'Inactive'}</span></td><td class="acts"><button class="btn sm ghost" onclick="customerDetails(${u.user_id})">View profile</button><button class="btn sm ${u.is_active ? 'bad' : ''}" onclick="customerActive(${u.user_id},${u.is_active ? 0 : 1})">${u.is_active ? 'Deactivate' : 'Activate'}</button></td></tr>`).join('') || '<tr><td colspan="8">No customers found.</td></tr>'}</tbody></table></div></div>`;
};
function filterAdminUsers() { const q = $('#usersearch').value.toLowerCase(); document.querySelectorAll('#admUsers tbody tr').forEach(r => r.style.display = r.dataset.search?.includes(q) ? '' : 'none') }
async function customerDetails(id) { const u = await api('userdetail', null, '&id=' + id); modal(`<div class="admin-profile-heading"><span class="admin-user-avatar large">${u.profile_photo ? `<img src="${esc(u.profile_photo)}" alt="${esc(u.full_name)}">` : esc((u.full_name || '?')[0])}</span><div><h3>${esc(u.full_name)}</h3><p>@${esc(u.username)} · ${esc(u.email)} · ${esc(u.phone || '')}</p></div></div><p>${esc(u.address || 'No address on file')}</p><h3>Booking history</h3><div class="tw"><table><thead><tr><th>Booking</th><th>Room</th><th>Stay</th><th>Status</th></tr></thead><tbody>${u.bookings.map(r => `<tr><td>#${r.reservation_id}</td><td>${esc(r.room_name)}</td><td>${r.check_in_date} to ${r.check_out_date}</td><td>${esc(r.status)}</td></tr>`).join('') || '<tr><td colspan="4">No bookings</td></tr>'}</tbody></table></div><h3>Payment history</h3>${u.payments.map(p => `<p>#${p.reservation_id} · ${money(p.amount)} · ${esc(p.payment_method)} · ${p.status}</p>`).join('') || '<p>No payments recorded.</p>'}`) }
async function customerActive(id, active) { await T(async () => { await api('useractive', { id, active }); go('users') }) }
/* Admin reports use payment transactions and booking data for separate chart views. */
const donutChart = rows => { const total = rows.reduce((s, x) => s + (+x[1] || 0), 0), colors = ['#23aaa3', '#6db3b7', '#aac2bf', '#878362', '#504f2f', '#ddd9cc']; let n = 0; const stops = rows.map((x, i) => { const a = n; n += total ? (+x[1] || 0) / total * 100 : 0; return `${colors[i % colors.length]} ${a}% ${n}%` }).join(',') || '#ddd9cc 0% 100%'; return `<div class="donutrow"><div class="donut" style="background:conic-gradient(${stops})"><span>${total}</span></div><div class="donutlegend">${rows.map((x, i) => `<div><i style="background:${colors[i % colors.length]}"></i>${esc(x[0])}<b>${x[1]}</b></div>`).join('') || '<small>No data</small>'}</div></div>` };
function monthlyTrendChart(year, bookings, revenue, labels = MON) {
    const width = 720, height = 270, left = 44, right = 62, top = 26, bottom = 38;
    const plotWidth = width - left - right, plotHeight = height - top - bottom, base = top + plotHeight;
    const maxBookings = Math.max(1, ...bookings), maxRevenue = Math.max(1, ...revenue), step = plotWidth / bookings.length;
    const moneyShort = value => value >= 1e6 ? `₱${(value / 1e6).toFixed(1)}m` : value >= 1e3 ? `₱${(value / 1e3).toFixed(0)}k` : money(value);
    const points = revenue.map((value, i) => [left + step * (i + .5), base - value / maxRevenue * plotHeight]);
    const path = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const areaPath = `M${points[0][0].toFixed(1)},${base} ${path} L${points[points.length - 1][0].toFixed(1)},${base} Z`;
    const grids = [0, .25, .5, .75, 1].map(ratio => {
        const y = base - plotHeight * ratio;
        return `<line class="trend-gridline" x1="${left}" y1="${y}" x2="${width - right}" y2="${y}"/><text class="trend-axis" x="${left - 8}" y="${y + 4}" text-anchor="end">${Math.round(maxBookings * ratio)}</text><text class="trend-axis" x="${width - right + 8}" y="${y + 4}">${esc(moneyShort(maxRevenue * ratio))}</text>`;
    }).join('');
    const columns = bookings.map((value, i) => {
        const barHeight = value / maxBookings * plotHeight, x = left + step * i + (step - 23) / 2, y = base - barHeight;
        return `<g><title>${labels[i]} ${year}: ${value} bookings, ${money(revenue[i])} approved revenue</title><rect class="trend-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="23" height="${barHeight.toFixed(1)}" rx="5" style="--bar-delay:${i * 45}ms"/><text class="trend-value" x="${(x + 11.5).toFixed(1)}" y="${Math.max(top + 12, y - 7).toFixed(1)}" text-anchor="middle">${value || ''}</text><text class="trend-month" x="${(left + step * (i + .5)).toFixed(1)}" y="${height - 10}" text-anchor="middle">${labels[i]}</text></g>`;
    }).join('');
    const dots = points.map(([x, y], i) => `<circle class="trend-point" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" style="--bar-delay:${250 + i * 80}ms"><title>${labels[i]} revenue: ${money(revenue[i])}</title></circle>`).join('');
    return `<div class="trend-legend"><span><i class="trend-legend-bookings"></i>Bookings</span><span><i class="trend-legend-revenue"></i>Approved revenue</span></div><div class="trend-scroll" tabindex="0" role="region" aria-label="Monthly bookings and revenue chart"><svg class="trend-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="MNB Resort monthly bookings and approved revenue for ${year}"><title>MNB Resort monthly bookings and approved revenue, ${year}</title><defs><linearGradient id="mnb-trend-bar-gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--ac)" stop-opacity=".68"/><stop offset="100%" stop-color="var(--ac)"/></linearGradient><linearGradient id="mnb-trend-area-gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--ac)" stop-opacity=".24"/><stop offset="100%" stop-color="var(--ac)" stop-opacity=".02"/></linearGradient></defs>${grids}<path class="trend-area" d="${areaPath}"/>${columns}<path class="trend-line" pathLength="100" d="${path}"/>${dots}</svg></div>`;
}
function statusProgressChart(rows) {
    const total = rows.length;
    return `<div class="progress-summary"><div class="progress-total"><span>Bookings this year</span><b>${total}</b></div>${ST.map((status, i) => {
        const count = rows.filter(row => row.status == status).length, percent = total ? count / total * 100 : 0;
        return `<div class="progress-row" data-status="${status}"><span>${status}</span><div class="progress-track"><i style="width:${percent.toFixed(2)}%;--bar-delay:${i * 90}ms"></i></div><b>${count}<small>${percent.toFixed(0)}%</small></b></div>`;
    }).join('')}</div>`;
}
const adminDashboardBase = adminDashboard;
adminDashboard = async () => { await adminDashboardBase(); await renderAdminOverviewCharts() };
let ADMIN_CHART_CACHE = null, ADMIN_CHART_RANGE = 12;
function setAdminChartRange(months) { ADMIN_CHART_RANGE = months; if (ADMIN_CHART_CACHE) renderAdminOverviewCharts(ADMIN_CHART_CACHE); }
async function renderAdminOverviewCharts(cachedData = null) {
    const host = $('#admin-performance-charts'); if (!host) return;
    const yr = +today().slice(0, 4);
    if (!cachedData) {
        const monthCount = +today().slice(5, 7), months = await Promise.all(Array.from({ length: monthCount }, (_, i) => api('report', null, `&p=month&d=${yr}-${String(i + 1).padStart(2, '0')}-01`)));
        const transactions = await api('adminpayments'), payments = transactions.filter(p => p.transaction_type == 'Payment' && p.status == 'Approved');
        const revenue = Array(monthCount).fill(0);
        payments.forEach(p => { const i = +(p.paid_at || '').slice(5, 7) - 1; if ((p.paid_at || '').slice(0, 4) == yr && i >= 0) revenue[i] += +p.amount });
        const roomCounts = {}; months.flat().forEach(r => roomCounts[r.room_name] = (roomCounts[r.room_name] || 0) + 1);
        ADMIN_CHART_CACHE = { months, revenue, roomCounts, transactions };
    }
    const { months, revenue: allRevenue, roomCounts, transactions } = ADMIN_CHART_CACHE;
    const start = Math.max(0, months.length - ADMIN_CHART_RANGE), visibleMonths = months.slice(start), bookings = visibleMonths.map(x => x.length), revenue = allRevenue.slice(start), labels = MON.slice(start);
    const rows = visibleMonths.flat(), allPayments = transactions.filter(p => p.transaction_type == 'Payment'), payments = allPayments.filter(p => p.status == 'Approved' && (p.paid_at || '').slice(0, 4) == yr);
    const popularRooms = Object.entries(roomCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const trend = monthlyTrendChart(yr, bookings, revenue, labels);
    const rangeLabel = ADMIN_CHART_RANGE === 12 ? 'year to date' : `last ${Math.min(ADMIN_CHART_RANGE, months.length)} months`;
    const rangeButtons = [3, 6, 12].map(n => `<button type="button" class="dashboard-range-btn ${ADMIN_CHART_RANGE === n ? 'active' : ''}" onclick="setAdminChartRange(${n})" aria-pressed="${ADMIN_CHART_RANGE === n}">${n === 12 ? '1Y' : `${n}M`}</button>`).join('');
    const paymentTotal = payments.reduce((sum, p) => sum + (+p.amount || 0), 0), approvedPaymentCount = allPayments.filter(p => p.status == 'Approved').length, paymentShare = allPayments.length ? approvedPaymentCount / allPayments.length * 100 : 0;
    const statusMix = donutChart(ST.map(status => [status, rows.filter(r => r.status === status).length]).filter(x => x[1]));
    const roomBars = popularRooms.length ? `<div class="dashboard-room-bars">${popularRooms.map(([name, count], i) => `<div class="dashboard-room-bar-row"><span title="${esc(name)}">${esc(name)}</span><div><i style="--room-width:${count / Math.max(...popularRooms.map(x => x[1])) * 100}%;--bar-delay:${i * 75}ms"></i></div><b>${count}</b></div>`).join('')}</div>` : '<p class="mut">No booking data for this period.</p>';
    host.innerHTML = `<div class="n c12 dashboard-chart-intro"><div><span class="dashboard-eyebrow">MNB RESORT ANALYTICS</span><h2>Resort performance · ${yr}</h2><p class="mut">Bookings, approved payments, and guest demand at a glance.</p></div><button class="btn sm ghost" onclick="go('rep')">Open full reports</button></div>
      <section class="n pad c8 dashboard-chart dashboard-trend"><header class="dashboard-chart-heading"><div><span class="dashboard-eyebrow">BOOKING PERFORMANCE</span><h2>Bookings & revenue</h2></div><div class="dashboard-range-controls" role="group" aria-label="Chart date range">${rangeButtons}</div></header><p class="dashboard-chart-caption">Monthly reservations and approved payments · ${rangeLabel}</p><div class="dashboard-trend-content">${trend}</div></section>
      <section class="n pad c4 dashboard-chart dashboard-status-chart"><header class="dashboard-chart-heading"><div><span class="dashboard-eyebrow">RESERVATION MIX</span><h2>Booking status</h2></div><span class="dashboard-chart-chip">${rows.length} stays</span></header><p class="dashboard-chart-caption">Status of reservations in this view.</p><div class="dashboard-status-donut">${statusMix}</div></section>
      <section class="n pad c4 dashboard-chart dashboard-mini-panel"><header class="dashboard-chart-heading"><div><span class="dashboard-eyebrow">GUEST DEMAND</span><h2>Monthly bookings</h2></div></header><p class="dashboard-chart-caption">${rangeLabel} · ${bookings.reduce((a,b)=>a+b,0)} reservations</p><div class="dashboard-mini-bars">${bookings.map((v,i)=>`<div title="${labels[i]}: ${v} bookings"><i style="--bar-height:${Math.max(v ? 8 : 2, v / Math.max(1,...bookings) * 100)}%;--bar-delay:${i*55}ms"></i><small>${labels[i]}</small></div>`).join('')}</div></section>
      <section class="n pad c4 dashboard-chart dashboard-mini-panel"><header class="dashboard-chart-heading"><div><span class="dashboard-eyebrow">PAYMENT ACTIVITY</span><h2>Approved collections</h2></div></header><div class="dashboard-payment-total">${money(paymentTotal)}</div><p class="dashboard-chart-caption">${payments.length} approved payments this year</p><div class="dashboard-payment-meter"><i style="--meter-value:${paymentShare}%"></i></div><small class="dashboard-payment-note">${approvedPaymentCount} of ${allPayments.length} payment records approved</small><button class="btn sm ghost" onclick="go('paymentsAdmin')">View payments</button></section>
      <section class="n pad c4 dashboard-chart dashboard-room-demand"><header class="dashboard-chart-heading"><div><span class="dashboard-eyebrow">TOP ACCOMMODATIONS</span><h2>Room & cottage demand</h2></div></header><p class="dashboard-chart-caption">Most booked accommodations this year.</p>${roomBars}</section>
      `;
}
/* Give rooms/cottages usable category and pricing views while retaining the availability calendar. */
const roomsViewBase = V.rooms; V.rooms = async (arg) => { await roomsViewBase(arg); const head = document.querySelector('#main>.row'); if (!head || ROOM_ARCH) return; const tools = document.createElement('div'); tools.className = 'row c12'; const cat = arg?.category || 'All', sort = arg?.mode == 'pricing' ? 'price' : 'name'; tools.innerHTML = `<select id="roomfilter" onchange="filterRoomCards()"><option ${cat == 'All' ? 'selected' : ''}>All</option><option ${cat == 'Room' ? 'selected' : ''}>Room</option><option ${cat == 'Cottage' ? 'selected' : ''}>Cottage</option></select><select id="roomorder" onchange="filterRoomCards()"><option value="name" ${sort == 'name' ? 'selected' : ''}>Sort by name</option><option value="price" ${sort == 'price' ? 'selected' : ''}>Price: low to high</option><option value="availability" ${arg?.mode == 'availability' ? 'selected' : ''}>Availability</option></select><button class="btn sm ghost" onclick="document.querySelector(\'#cal\')?.scrollIntoView({behavior:\'smooth\'})">Availability calendar</button>`; head.after(tools); filterRoomCards() };
function filterRoomCards() { const cat = $('#roomfilter')?.value || 'All', sort = $('#roomorder')?.value || 'name'; let rows = ROOMS.filter(r => cat == 'All' || String(r.category).toLowerCase() == cat.toLowerCase()); rows.sort((a, b) => sort == 'price' ? +a.rate_per_night - +b.rate_per_night : sort == 'availability' ? +b.is_available - +a.is_available : String(a.room_name).localeCompare(String(b.room_name))); const box = $('#roomcards'); if (box) box.innerHTML = rows.map(r => `<div class="n card c4">${rimg(r)}<h3>${esc(r.room_name)}</h3><small>${esc(r.category)} · ${r.capacity} guests</small>${r.description ? `<p>${esc(r.description)}</p>` : ''}${r.amenities ? `<small>Amenities: ${esc(r.amenities)}</small>` : ''}<b>${money(r.rate_per_night)}/night</b><span class="badge ${r.is_available == 1 ? 'Confirmed' : 'Cancelled'}">${r.is_available == 1 ? 'Available' : 'Disabled'}</span><div class="row"><button class="btn sm" onclick="roomForm(${r.room_id})">Edit</button><button class="btn sm ghost" onclick="archiveRoom(${r.room_id},0)">Archive</button><button class="btn sm bad" onclick="deleteRoom(${r.room_id})">Delete</button></div></div>`).join('') || '<p class="mut">No rooms in this category.</p>' }
/* Inventory brings rooms, cottages, and rates together; the calendar has its own Availability page. */
V.rooms = async () => {
    ROOM_ARCH = 0; ROOMS = await api('rooms');
    M().innerHTML = `<section class="inventory-page c12"><header class="inventory-heading"><div><span class="dashboard-eyebrow">ACCOMMODATIONS</span><h2>Rooms & cottages</h2><p class="mut">Manage descriptions, rates, availability, and photo galleries in one place.</p></div><button class="btn sm ghost" onclick="roomForm(0)">+ Add accommodation</button></header><div class="inventory-toolbar"><div class="inventory-tabs"><button id="activeRoomsBtn" class="on" onclick="toggleRoomArchive(0)">Active inventory</button><button id="archivedRoomsBtn" onclick="toggleRoomArchive(1)">Archived</button></div><label class="inventory-filter">Type<select id="roomfilter" onchange="filterRoomCards()"><option value="All">All types</option><option value="Room">Rooms</option><option value="Cottage">Cottages</option><option value="Suite">Suites</option><option value="Event">Event spaces</option></select></label><label class="inventory-filter">Sort by<select id="roomorder" onchange="filterRoomCards()"><option value="name">Name</option><option value="price">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label></div><div id="roomcards" class="g inventory-grid"></div></section>`;
    filterRoomCards();
};
function inventoryCards(rows) {
    const box = $('#roomcards'); if (!box) return;
    box.innerHTML = rows.map(r => `<article class="n card accommodation-card">${rimg(r)}<div class="accommodation-info"><div class="accommodation-tags"><span class="badge">${esc(r.category || 'Room')}</span><span class="badge ${r.is_available == 1 ? 'Confirmed' : 'Cancelled'}">${r.is_available == 1 ? 'Available' : 'Closed'}</span></div><h3>${esc(r.room_name)}</h3><p class="accommodation-meta">Up to ${r.capacity} guests</p>${r.description ? `<p class="accommodation-description">${esc(r.description)}</p>` : ''}${r.amenities ? `<p class="accommodation-amenities"><b>Amenities</b> · ${esc(r.amenities)}</p>` : ''}<div class="accommodation-footer"><div><b class="accommodation-price">${money(r.rate_per_night)}</b><small> / night</small></div><div class="accommodation-actions"><button class="btn sm ghost" onclick="roomDetails(${r.room_id})">Details</button><button class="btn sm ghost" onclick="roomForm(${r.room_id})">Edit</button>${ROOM_ARCH ? `<button class="btn sm ghost" onclick="archiveRoom(${r.room_id},0)">Restore</button>` : `<button class="btn sm ghost" onclick="archiveRoom(${r.room_id},1)">Archive</button>`}<button class="btn sm ghost" onclick="deleteRoom(${r.room_id})">Delete</button></div></div></div></article>`).join('') || `<p class="n pad c12 mut">${ROOM_ARCH ? 'No archived accommodations.' : 'No rooms or cottages match these filters.'}</p>`;
}
function filterRoomCards() {
    const cat = $('#roomfilter')?.value || 'All', sort = $('#roomorder')?.value || 'name';
    const rows = ROOMS.filter(r => cat == 'All' || String(r.category).toLowerCase() == cat.toLowerCase()).sort((a, b) => sort == 'price' ? +a.rate_per_night - +b.rate_per_night : sort == 'price-desc' ? +b.rate_per_night - +a.rate_per_night : String(a.room_name).localeCompare(String(b.room_name)));
    inventoryCards(rows);
}
function roomDetails(id) {
    const r = ROOMS.find(x => x.room_id == id); if (!r) return;
    modal(`<h3>${esc(r.room_name)}</h3>${rimg(r,'detail-gallery')}<div class="detail-summary"><span class="badge">${esc(r.category || 'Room')}</span><span>${r.capacity} guests</span><b>${money(r.rate_per_night)} / night</b><span class="badge ${r.is_available == 1 ? 'Confirmed' : 'Cancelled'}">${r.is_available == 1 ? 'Available to book' : 'Currently closed'}</span></div>${r.description ? `<div class="detail-copy"><h4>About this accommodation</h4><p>${esc(r.description)}</p></div>` : ''}${r.amenities ? `<div class="detail-copy"><h4>Amenities</h4><p>${esc(r.amenities)}</p></div>` : ''}`);
}
async function refreshRooms() { ROOMS = await api('rooms', null, '&arch=' + ROOM_ARCH); if ($('#roomcards')) filterRoomCards() }
async function toggleRoomArchive(v = 0) {
    const y = window.scrollY; ROOM_ARCH = v; ROOMS = await api('rooms', null, '&arch=' + v);
    $('#activeRoomsBtn')?.classList.toggle('on', !v); $('#archivedRoomsBtn')?.classList.toggle('on', !!v);
    const add = document.querySelector('.inventory-heading>.btn'); if (add) add.classList.toggle('hidden', !!v);
    filterRoomCards(); requestAnimationFrame(() => window.scrollTo(0, y));
}
async function archiveRoom(id, arch) { const y = window.scrollY; await T(async () => { await api('archiveroom', { id, arch }); toast(arch ? 'Accommodation archived' : 'Accommodation restored'); await refreshRooms(); requestAnimationFrame(() => window.scrollTo(0, y)) }) }
async function deleteRoom(id) { const fromArchive=!!ROOM_ARCH, prompt=fromArchive?'Remove this accommodation from Archived? Its booking history will be kept.':'Move this accommodation to Archived?'; if (!confirm(prompt)) return; const y = window.scrollY; await T(async () => { const result=await api('delroom', { id }); toast(result.deleted ? 'Accommodation removed from Archived' : 'Accommodation moved to Archived'); await refreshRooms(); requestAnimationFrame(() => window.scrollTo(0, y)) }) }
V.availability = async () => {
    ROOM_ARCH = 0; ROOMS = await api('rooms');
    M().innerHTML = `<section class="n pad c12 availability-page"><header class="inventory-heading"><div><span class="dashboard-eyebrow">ROOM PLANNING</span><h2>Availability calendar</h2><p class="mut">See confirmed stays against rooms available for booking.</p></div><div class="calnav"><button class="btn sm ghost" onclick="shiftCal(-1)" aria-label="Previous month">&lsaquo;</button><input type="month" id="cm" value="${today().slice(0,7)}" onchange="cal()"><button class="btn sm ghost" onclick="shiftCal(1)" aria-label="Next month">&rsaquo;</button></div></header><div class="availability-summary"><span><b>${ROOMS.filter(r=>r.is_available==1).length}</b> active rooms / cottages</span><span class="availability-legend"><i></i> Confirmed bookings</span></div><div id="cal"></div></section>`;
    await cal();
};
async function refreshAvailability() { if (!$('#cal')) return; ROOMS = await api('rooms'); await cal() }

/* Guest payment submissions stay pending until an admin checks the receipt. */
V.payments = async () => { const d = await api('payments'), due = d.bookings.reduce((a, r) => a + Math.max(0, +r.total - (+r.amount_paid || 0)), 0), paid = d.bookings.reduce((a, r) => a + (+r.amount_paid || 0), 0); window.PAYMENT_SETTINGS=d.settings; M().innerHTML = `<div class="n stat c6"><div class="ico">${ic('card')}</div><div><small>Amount paid</small><div class="big">${money(paid)}</div></div></div><div class="n stat c6"><div class="ico">${ic('clock')}</div><div><small>Remaining balance</small><div class="big">${money(due)}</div></div></div>${gcashPaymentDetailsMarkup(d.settings)}<div class="n pad c12"><h2>Unpaid and partially paid bookings</h2><div class="tw">${d.bookings.filter(r => r.payment_status != 'Paid').map(r => `<div class="paymentrow"><b>#${r.reservation_id} · ${esc(r.room_name)}</b><span>${r.check_in_date} to ${r.check_out_date}</span><span>${money(r.amount_paid)} paid of ${money(r.total)} · ${r.payment_status}</span><div class="acts"><button class="btn sm ghost" onclick="paymentReceipt(${r.reservation_id})">Statement</button>${r.status==='Pending'&&r.downpayment_deadline_at&&r.downpayment_proof_status!=='Pending'?`<button class="btn sm" onclick="resumeDownpayment(${r.reservation_id})">${tr('Upload proof')}</button>`:r.status==='Pending'&&r.downpayment_proof_status==='Pending'?'<small class="mut">Downpayment proof awaiting review</small>':r.status==='Checked-In'?`<button class="btn sm" onclick="guestPaymentForm(${r.reservation_id},${r.total},${r.amount_paid})">Submit proof</button>`:'<small class="mut">Payment available at check-in</small>'}</div></div>`).join('') || '<p class="mut">All bookings are paid in full.</p>'}</div></div><div class="n pad c12"><h2>Payment history & proof status</h2><div class="tw">${d.history.length ? `<table class="payment-table"><thead><tr><th>Date</th><th>Booking</th><th>Room</th><th>Method</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>${d.history.map(p => `<tr><td>${p.paid_at.slice(0, 16)}</td><td>#${p.reservation_id}<br><small>${esc(p.payment_kind||'Balance')}</small></td><td>${esc(p.room_name)}</td><td>${esc(p.payment_method)}</td><td>${money(p.amount)}</td><td><span class="badge ${p.status}">${esc(p.status || 'Approved')}</span></td><td><button class="btn sm ghost" onclick="paymentReceipt(${p.reservation_id})">Statement</button></td></tr>`).join('')}</tbody></table>` : '<p class="mut">No payments or proof submissions yet.</p>'}</div></div>` };
function guestPaymentForm(id, total, paid) { const remaining = Math.max(0, +total - (+paid || 0)); modal(`<h3>Submit payment proof · Booking #${id}</h3><p>Remaining balance: <b>${money(remaining)}</b></p>${gcashPaymentDetailsMarkup(window.PAYMENT_SETTINGS || {})}<label>Amount<input id="guestpayamount" type="number" min="0.01" max="${remaining}" step="0.01"></label><label>Payment method<select id="guestpaymethod"><option>GCash</option><option>Bank transfer</option><option>Cash</option><option>Other</option></select></label><label>Receipt / proof (JPEG, PNG, WebP; max 3 MB)<input id="guestpayfile" type="file" accept="image/jpeg,image/png,image/webp" onchange="validatePaymentProof(this,'guestPaymentFileError')"></label><small id="guestPaymentFileError" class="payment-proof-error" role="alert" hidden></small><button id="guestPaymentSubmit" class="btn" onclick="submitGuestPayment(${id})">Send for review</button>`) }
async function submitGuestPayment(id) {
    const button = $('#guestPaymentSubmit');
    if (!button || button.disabled) return;
    const restoreButton = buttonLoading(button, 'Submitting proof…');
    try {
        await T(async () => {
            const input = $('#guestpayfile'), file = input?.files[0];
            if (!file) return toast('Choose a payment proof image first.', 1);
            if (!validatePaymentProof(input, 'guestPaymentFileError')) return toast('⚠ Choose a JPEG, PNG, or WebP image file.', 1);
            if (file.size > 3e6) return toast('Image must be under 3 MB.', 1);
            const proof = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file) });
            await api('submitpayment', { reservation_id: id, amount: $('#guestpayamount').value, method: $('#guestpaymethod').value, proof });
            document.querySelector('.modal')?.remove();
            toast('Payment proof sent for admin review');
            go('payments');
        });
    } finally {
        restoreButton();
    }
}
const paymentsAdminBase = V.paymentsAdmin; V.paymentsAdmin = async arg => { window.ADMIN_PAYMENTS = await api('adminpayments'); return paymentsAdminBase(arg) };
const profileViewBeforeOtp=V.profile;V.profile=async()=>{await profileViewBeforeOtp();const box=document.querySelector('#main > .n.pad.c12');if(box)box.innerHTML='<h2>Change password</h2><p class="mut">For security, we will email a one-time code before changing your password.</p><div class="row"><label>Current password<input id="o1" type="password" autocomplete="current-password"></label><button class="btn" onclick="requestPasswordOtp()">Email me a code</button></div><div id="passwordOtpStep" class="hidden"><div class="row"><label>Email verification code<input id="passwordOtp" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label><label>New password (6+)<input id="newPassword" type="password" autocomplete="new-password"></label><label>Confirm new password<input id="confirmPassword" type="password" autocomplete="new-password"></label></div><button class="btn" onclick="savePw()">Verify code and change password</button></div>'};
async function requestPasswordOtp(){await T(async()=>{const r=await api('password',{old:$('#o1').value});$('#passwordOtpStep').classList.remove('hidden');toast('Password verification code sent to '+r.email)})}
savePw=async()=>{if($('#newPassword').value.length<6)return toast('New password must be at least 6 characters.',1);if($('#newPassword').value!==$('#confirmPassword').value)return toast('Passwords do not match.',1);await T(async()=>{await api('changepassword',{code:$('#passwordOtp').value,password:$('#newPassword').value});toast('Password changed successfully.');go('profile')})};
V.logout = () => logout();
boot().catch(error => {
    console.error('Application startup failed:', error);
    if ($('#authError')) {
        openAuth(false);
        showAuthError(error.message || 'The page could not load. Check your internet connection and try again.');
    } else {
        toast(error.message || 'The page could not load. Check your internet connection and try again.', 1);
    }
});

/* Keep dashboards responsive and prevent a full 300-row audit reload every poll. */
function scheduleLiveRefresh(delay) {
    clearTimeout(live);
    if (!U || document.hidden || ['msg','scan'].includes(CUR)) return;
    const wait = delay ?? (CUR==='home' && U.user_role==='Admin' ? 15000 : CUR==='activity' ? 4000 : 4000);
    live = setTimeout(async()=>{await refreshLive();scheduleLiveRefresh()},wait);
}
let ACTIVITY_CURSOR = 0;
async function refreshActivity() {
    if (!$('#activityrows')) return;
    const rows = await api('activity', null, ACTIVITY_CURSOR ? `&after=${ACTIVITY_CURSOR}` : '');
    if (!rows.length) return;
    ACTIVITY_CURSOR = Math.max(ACTIVITY_CURSOR, ...rows.map(x=>+x.activity_id||0));
    const body = $('#activityrows');
    if (body) { body.insertAdjacentHTML('afterbegin', activityRows(rows.slice().reverse())); while (body.rows.length > 100) body.deleteRow(body.rows.length-1); }
}
V.activity = async () => {
    const rows = await api('activity');
    ACTIVITY_CURSOR = rows.reduce((max,row)=>Math.max(max,+row.activity_id||0),0);
    M().innerHTML = `<div class="n pad c12"><div class="section-heading"><div><span class="dashboard-eyebrow">ADMIN ACTIVITY</span><h2>Activity log</h2><p class="mut">New actions appear automatically.</p></div></div><div class="tw"><table><thead><tr><th>Date / time</th><th>User · role</th><th>Action</th><th>Details</th></tr></thead><tbody id="activityrows">${activityRows(rows)}</tbody></table></div></div>`;
};

/* Give package and add-on records separate, responsive groups. */
V.packages = async () => {
    const rows = await api('packages'); window.PACKAGES = rows;
    const section = (type,title,caption) => { const items=rows.filter(p=>p.item_type===type&&!Number(p.is_archived)); return `<section class="n pad package-section"><header class="section-heading"><div><span class="dashboard-eyebrow">${type==='Package'?'STAY EXPERIENCES':'OPTIONAL EXTRAS'}</span><h2>${title}</h2><p class="mut">${caption}</p></div><span class="account-count">${items.length}</span></header><div class="package-grid">${items.map(p=>`<article class="package-card"><div class="package-card-top"><span class="badge">${esc(p.item_type)}</span><span class="badge ${p.is_active?'Confirmed':'Cancelled'}">${p.is_active?'Active':'Disabled'}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.description||'No description provided.')}</p><div class="package-card-footer"><b>${money(p.price)}</b><div><button type="button" class="btn sm ghost" onclick="packageForm(${p.package_id})">Edit</button><button type="button" class="btn sm ${p.is_active?'bad':''}" onclick="packageActive(${p.package_id},${p.is_active?0:1})">${p.is_active?'Disable':'Enable'}</button><button type="button" class="btn sm ghost" onclick="packageArchive(${p.package_id},1,this)">Archive</button></div></div></article>`).join('')||'<p class="mut package-empty">No items yet.</p>'}</div></section>` };
    const archived=rows.filter(p=>Number(p.is_archived));
    const archiveSection=`<section class="n pad package-section"><header class="section-heading"><div><span class="dashboard-eyebrow">ARCHIVE</span><h2>Archived items</h2><p class="mut">Restore an item when needed, or permanently delete it from here.</p></div><span class="account-count">${archived.length}</span></header><div class="package-grid">${archived.map(p=>`<article class="package-card"><div class="package-card-top"><span class="badge">${esc(p.item_type)}</span><span class="badge Cancelled">Archived</span></div><h3>${esc(p.name)}</h3><p>${esc(p.description||'No description provided.')}</p><div class="package-card-footer"><b>${money(p.price)}</b><div><button type="button" class="btn sm ghost" onclick="packageArchive(${p.package_id},0,this)">Restore</button><button type="button" class="btn sm bad" onclick="packageDelete(${p.package_id},this)">Delete permanently</button></div></div></article>`).join('')||'<p class="mut package-empty">No archived items yet.</p>'}</div></section>`;
    M().innerHTML=`<div class="package-page c12"><header class="inventory-heading"><div><span class="dashboard-eyebrow">GUEST OFFERINGS</span><h1>Packages & add-ons</h1><p class="mut">Manage stay bundles and optional services.</p></div><button type="button" class="btn" onclick="packageForm()">+ Add item</button></header>${section('Package','Stay packages','Room bundles and planned experiences.')}${section('Add-on','Optional add-ons','Extra services guests can add to a stay.')}${archiveSection}</div>`;
};

/* Make guest shortcuts visible on the home cards and keep favorite state in sync. */
const guestHomeWithoutFavorites = V.home;
V.home = async () => {
    await guestHomeWithoutFavorites();
    if (U?.user_role !== 'Guest' || CUR !== 'home') return;
    const heading = [...M().querySelectorAll('h2')].find(node=>node.textContent.trim()==='Our accommodations');
    if (!heading) return;
    const rooms = await api('avail', null, `&ci=${today()}&co=${today(1)}`);
    let card = heading.nextElementSibling, index = 0;
    while (card?.classList.contains('card') && index < rooms.length) {
        card.querySelector('.favorite-toggle')?.remove();
        const room = rooms[index++], button = document.createElement('button');
        button.type='button'; button.className='btn sm ghost favorite-toggle'; button.dataset.favoriteId=room.room_id;
        button.textContent=room.is_favorite?'♥ Saved':'♡ Save favorite'; button.setAttribute('aria-pressed',String(!!room.is_favorite));
        button.addEventListener('click',()=>toggleFavorite(room.room_id)); card.append(button); card=card.nextElementSibling;
    }
};
async function toggleFavorite(id) {
    await T(async()=>{
        const result=await api('togglefavorite',{room:id}), saved=!!result.saved;
        document.querySelectorAll(`#fav-${id},[data-favorite-id="${id}"]`).forEach(button=>{button.textContent=saved?'♥ Saved':'♡ Save favorite';button.setAttribute('aria-pressed',String(saved));});
        toast(saved?'Added to favorites':'Removed from favorites');
    });
}
async function removeFavoriteAndRefresh(id) {
    await T(async()=>{await api('togglefavorite',{room:id});toast('Removed from favorites');await V.favs()});
}
V.favs = async () => {
    const rooms=await api('favorites');
    M().innerHTML=`<header class="n pad c12 guest-page-heading"><span class="dashboard-eyebrow">SAVED STAYS</span><h1>Favorite rooms & cottages</h1><p class="mut">Your saved places are ready when you are.</p><button class="btn sm ghost" onclick="go('book')">Browse accommodations</button></header>${rooms.map(r=>`<article class="n card c4 guest-favorite-card">${rimg(r)}<div><span class="badge">${esc(r.category)}</span><h2>${esc(r.room_name)}</h2><p class="mut">Up to ${r.capacity} guests</p><b>${money(r.rate_per_night)} / night</b></div><button class="btn sm ghost" data-favorite-id="${r.room_id}" aria-pressed="true" onclick="removeFavoriteAndRefresh(${r.room_id})">♥ Remove favorite</button><button class="btn sm" onclick="go('book')">Check availability</button></article>`).join('')||'<p class="n pad c12 mut">No favorites saved yet. Browse accommodations and tap “Save favorite.”</p>'}`;
};
