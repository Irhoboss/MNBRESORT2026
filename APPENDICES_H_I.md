# Appendix H – System (Softcopy)

## Nilalaman ng electronic copy

Ang project folder na `MNBRESORT2026-main` ang softcopy ng MNB-RESORT system. Kabilang dito ang Laravel application at mga pangunahing file nito:

| Bahagi | Mga aktuwal na file/folder | Gamit |
|---|---|---|
| Laravel entry point at setup | `artisan`, `bootstrap/`, `config/`, `routes/`, `composer.json`, `composer.lock` | Laravel setup, configuration, at routing |
| Application source | `app/Http/Controllers/`, `app/Models/`, `app/Support/` | API, Google sign-in, database access, at helper functions |
| User interface | `resources/views/` | Blade pages, kabilang ang `index.blade.php` |
| Public styles at interactions | `public/style.css`, `public/app.js` | CSS styling at browser-side JavaScript |
| Public images | `public/images/resort/`, `public/images/login/` | Resort at login page images |
| Database changes | `database/migrations/2026_11_18_add_housekeeping_module.sql` | Housekeeping table at schema updates |
| Configuration template | `.env.example` | Mga pangalan ng environment setting; walang live credentials |
| Deployment guide | `LARAVEL.md` | Server, database, Google sign-in, at email setup |

### Database export

**Hindi kasama sa kasalukuyang project folder ang `database.sql` full export.** Gumawa ng export mula sa aktuwal na MNB-RESORT database gamit ang phpMyAdmin (Export → SQL) at ilagay ito sa softcopy bago isumite. Huwag isama ang production passwords, personal guest data, o live credentials sa kopyang ipapamahagi. Ang `database/migrations/2026_11_18_add_housekeeping_module.sql` ay schema update lamang para sa housekeeping; hindi ito kapalit ng buong database export.

### Setup at deployment

1. Gumamit ng PHP 8.2 o mas bago, MySQL, `pdo_mysql`, at Apache `mod_rewrite`.
2. Kopyahin ang `.env.example` bilang `.env` at ilagay ang sariling development database settings. Gumawa ng bagong `APP_KEY`; magtakda ng SMTP at Google OAuth values kung gagamitin ang mga feature na iyon. Huwag kopyahin o isama ang confidential production values.
3. I-install ang Composer dependencies gamit ang `composer install` kung kailangan at available ang Composer. May `vendor/` dependency folder din ang deployment package kung kasama ito sa kopya.
4. I-import ang `database.sql` export sa development database. Ilapat lamang ang mga SQL update file na kailangan at hindi pa nailalapat sa schema.
5. Itakda ang `APP_URL` at database configuration sa `.env`. Gawing writable para sa PHP ang `storage/`, `bootstrap/cache/`, at `public/uploads/`.
6. Para sa deployment sa Apache, ituro ang document root sa `public/` kung pinapayagan ng hosting provider. Tingnan ang `LARAVEL.md` para sa detalyadong Apache at InfinityFree notes.

---

# Appendix I – Sample Source Codes

Ang mga sumusunod ay pinaikling sipi mula sa aktuwal na project files. Ang `…` ay nagpapahiwatig na may mga linyang nilaktawan.

## 1. Laravel web routes

**Filename:** `routes/web.php`  
**Purpose:** Itinatakda ang mga page route, Google sign-in routes, at API endpoint na dinadaan sa `ApiController`.

```php
Route::view('/', 'index');
Route::get('/auth/google', [GoogleAuthController::class, 'redirect'])->name('google.redirect');
Route::get('/auth/google/callback', [GoogleAuthController::class, 'callback'])->name('google.callback');
Route::view('/privacy', 'legal', ['page' => 'privacy'])->name('privacy');
Route::match(['GET', 'POST'], '/api', ApiController::class)
    ->middleware('throttle:120,1')->name('api');
```

## 2. Reservation processing

**Filename:** `app/Http/Controllers/ApiController.php`  
**Purpose:** Tumatanggap ng booking request ng guest, nagbe-validate ng petsa at kapasidad, nagsusuri sa availability ng kuwarto sa loob ng transaction, at nagtatala ng reservation.

```php
$u = need('Guest');
$room = (int)($in['room'] ?? 0);
$ci = $in['ci'] ?? '';
$co = $in['co'] ?? '';
$g = (int)($in['guests'] ?? 0);
if (!dt($ci) || !dt($co) || $co <= $ci || $ci < date('Y-m-d')) {
    out(['error' => 'Invalid dates'], 422);
}
$pdo->beginTransaction();
$r = q("SELECT * FROM accommodations WHERE room_id=? AND is_available=1
    AND is_archived=0 AND operational_status='Available' FOR UPDATE", [$room])->fetch();
if (!$r || $g < 1 || $g > $r['capacity']) {
    $pdo->rollBack();
    out(['error' => 'Room not available for that many guests'], 422);
}
if (!free($room, $ci, $co)) {
    $pdo->rollBack();
    out(['error' => 'Sorry, that room was just booked for those dates'], 409);
}
q("INSERT INTO reservations(guest_id,room_id,check_in_date,check_out_date,guest_count)
    VALUES(?,?,?,?,?)", [$u['user_id'], $room, $ci, $co, $g]);
```

## 3. Database access model

**Filename:** `app/Models/ResortData.php`  
**Purpose:** Isinasentro ang PDO MySQL connection at prepared query execution para sa kasalukuyang database schema.

```php
final class ResortData
{
    private static ?PDO $connection = null;

    public static function connection(): PDO
    {
        if (self::$connection === null) {
            $database = config('mnb.database');
            self::$connection = new PDO(
                'mysql:host='.$database['host'].';dbname='.$database['name'].';charset=utf8mb4',
                $database['user'],
                $database['password'],
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                 PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
            );
        }
        return self::$connection;
    }
```

## 4. Housekeeping database structure

**Filename:** `database/migrations/2026_11_18_add_housekeeping_module.sql`  
**Purpose:** Lumilikha ng `housekeeping_tasks` table para sa cleaning tasks, staff assignment, reservation link, priority, at task status.

```sql
CREATE TABLE IF NOT EXISTS housekeeping_tasks (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  task_code VARCHAR(30) NOT NULL,
  room_id INT NOT NULL,
  assigned_staff_id INT NULL,
  created_by INT NOT NULL,
  reservation_id INT NULL,
  task_category VARCHAR(80) NOT NULL,
  description VARCHAR(500) NULL,
  priority ENUM('Low','Normal','High','Urgent') NOT NULL DEFAULT 'Normal',
  status ENUM('Pending','Assigned','Accepted','In Progress','Paused',
    'Completed','Awaiting Inspection','Approved','Rejected','Cancelled')
    NOT NULL DEFAULT 'Pending',
  PRIMARY KEY (id),
  UNIQUE KEY uq_housekeeping_task_code (task_code),
  KEY idx_housekeeping_room (room_id),
  KEY idx_housekeeping_staff_status (assigned_staff_id,status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

## 5. Blade user interface

**Filename:** `resources/views/index.blade.php`  
**Purpose:** Nagpapakita ng login password input at accessible na button para ipakita o itago ang password.

```blade
<div class="auth-password-control">
    <input id="pw" type="password" autocomplete="current-password"
        placeholder="Password" oninput="clearAuthError()"
        onkeydown="event.key=='Enter'&&authGo()">
    <button id="pwToggle" class="auth-password-toggle" type="button"
        aria-label="Show password" aria-controls="pw" aria-pressed="false"
        onclick="togglePasswordVisibility()">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"
            stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/>
        </svg>
    </button>
</div>
```

## 6. CSS interface styling

**Filename:** `public/style.css`  
**Purpose:** Inaayos ang puwesto at laki ng password input at toggle button sa login form.

```css
.auth-main .auth-password-control {
    position: relative;
    width: 100%;
    min-width: 0;
}

.auth-main .auth-password-control>input {
    display: block;
    width: 100%;
    min-width: 0;
    padding-right: 54px;
}

.auth-password-toggle {
    position: absolute;
    top: 50%;
    right: 8px;
    display: grid;
    place-items: center;
}
```

## 7. JavaScript password visibility interaction

**Filename:** `public/app.js`  
**Purpose:** Binabago ang password input sa text/password at ina-update ang accessible label at pressed state ng toggle.

```javascript
function togglePasswordVisibility(){
    const password = $('#pw'), button = $('#pwToggle');
    if (!password || !button) return;
    const visible = password.type === 'password';
    password.type = visible ? 'text' : 'password';
    button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    button.setAttribute('aria-pressed', String(visible));
    button.innerHTML='<svg class="password-eye-open" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><svg class="password-eye-closed" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a15.7 15.7 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 3-.4"/></svg>';
    button.classList.toggle('is-visible', visible);
}
```

## 8. QR check-in/check-out verification

**Filename:** `app/Http/Controllers/ApiController.php`  
**Purpose:** Sinusuri ng staff/admin ang reservation QR token. Binabago nito ang status mula Confirmed patungong Checked-In, o mula Checked-In patungong Completed; sa checkout ay lumilikha rin ng housekeeping task.

```php
case 'checkqr':
    need('Staff', 'Admin');
    $code = clean($in['code'] ?? '', 255);
    $pdo->beginTransaction();
    $r = q("SELECT r.*,u.full_name,a.room_name FROM reservations r
        JOIN users u ON u.user_id=r.guest_id
        JOIN accommodations a ON a.room_id=r.room_id
        WHERE qr_code_hash=? FOR UPDATE", [$code])->fetch();
    if (!$r || !in_array($r['status'], ['Confirmed','Checked-In'], true)) {
        $pdo->rollBack();
        out(['error' => 'This QR was already used or has expired.'], 409);
    }
    $next = $r['status'] == 'Confirmed' ? 'Checked-In' : 'Completed';
    // … Updates reservation/room state and creates a housekeeping task at checkout.
```

## 9. Housekeeping inspection processing

**Filename:** `app/Http/Controllers/ApiController.php`  
**Purpose:** Pinapayagan ang Admin na mag-apruba o tumanggi sa natapos na cleaning task. Kapag aprubado, minamarkahang available ang kuwarto; kapag tinanggihan, ibinabalik ito sa cleaning.

```php
case 'housekeepinginspect':
    $u = need('Admin');
    $id = (int)($in['task_id'] ?? 0);
    $decision = $in['decision'] ?? '';
    if (!in_array($decision, ['Approved','Rejected'], true)) {
        out(['error' => 'Choose Approved or Rejected'], 422);
    }
    $task = q("SELECT * FROM housekeeping_tasks WHERE id=? FOR UPDATE", [$id])->fetch();
    if (!$task || $task['status'] != 'Awaiting Inspection') {
        out(['error' => 'This task is not awaiting inspection'], 422);
    }
    // … Saves checklist results and inspection decision in a transaction.
    if ($decision == 'Approved') {
        q("UPDATE housekeeping_tasks SET status='Approved' WHERE id=?", [$id]);
        q("UPDATE accommodations SET operational_status='Available', is_available=1
            WHERE room_id=?", [$task['room_id']]);
    }
```

