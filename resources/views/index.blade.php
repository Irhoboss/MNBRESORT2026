<!DOCTYPE html>
<html lang="en" data-theme="light">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>MNB Resort</title>
    <meta name="description" content="Find your next coastal getaway at MNB Resort in Papaya, Nasugbu, Batangas. Explore beachfront rooms, family stays, and cottages.">
    <script>try { document.documentElement.dataset.theme = localStorage.mnbTheme || 'light' } catch (e) { }</script>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="style.css?v={{ filemtime(public_path('style.css')) }}">
    <meta name="csrf-token" content="{{ csrf_token() }}">
</head>

<body>
    <div id="landing" class="landing-page {{ session('google_error') ? 'hidden' : '' }}">
        <header class="landing-nav">
            <a class="landing-brand" href="#home" aria-label="MNB Resort home">
                <span class="landing-brand-mark">M</span>
                <span><b>MNB</b> <span>RESORT</span></span>
            </a>
            <nav id="landing-nav-links" class="landing-nav-links" aria-label="Main navigation">
                <span class="landing-nav-indicator" aria-hidden="true"></span>
                <a href="#home" class="is-current" aria-current="location">Home</a>
                <a href="#stay">Stays</a>
                <a href="#experiences">Explore</a>
                <a href="#experience">About us</a>
                <a href="#questions">FAQs</a>
            </nav>
            <button class="landing-menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="landing-nav-links" aria-expanded="false" onclick="toggleLandingMenu(this)"><span></span><span></span></button>
            <div class="landing-nav-actions">
                <button class="landing-login" type="button" onclick="openAuth(0)">Log in</button>
                <button class="landing-nav-cta" type="button" onclick="openAuth(true)">Book your stay <span aria-hidden="true">↗</span></button>
            </div>
        </header>
        <section id="home" class="landing-hero">

            <div class="landing-hero-layout">
                <div class="landing-hero-content">
                    <span class="landing-eyebrow"><span></span> YOUR COASTAL ESCAPE · NASUGBU, BATANGAS</span>
                    <h1>NEVER STOP<br>EXPLORING<br><em>THE SHORE.</em></h1>
                    <p>Find your pace by the sea. From slow mornings to weekends with your favorite people, your next escape starts here.</p>
                    <button class="landing-primary" type="button" onclick="openAuth(1)">Explore your stay <span aria-hidden="true">→</span></button>
                    <div class="landing-location"><span aria-hidden="true">⌖</span> PAPAYA · NASUGBU · BATANGAS</div>
                </div>
                <div class="landing-hero-visual">
                    <button class="landing-hero-photo" type="button" aria-label="View the Papaya coastline with hills and colorful flags" onclick="openLandingPhoto('images/resort/landing_first_view.jpg','Papaya coastline with hills and colorful flags')"><span class="landing-hero-photo-label">PAPAYA COASTLINE · NASUGBU <b>↗</b></span></button>
                    <div class="landing-hero-float landing-hero-float-one"><span><svg class="landing-weather-icon" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2v2M5 5l1.4 1.4M3 12h2m11-5.6L18 5"/><path d="m8 19-1 2m6-2-1 2m6-2-1 2"/></g><path fill="currentColor" d="M8.2 18.2a4.2 4.2 0 0 1-.1-8.4 5.6 5.6 0 0 1 10.8 1.3 3.6 3.6 0 0 1-.5 7.1Z"/></svg></span><div><b>Closer to the coast</b><small>Make room to slow down</small></div></div>
                    <div class="landing-hero-float landing-hero-float-two"><b>Find your pace.</b><span>Stay by the sea</span></div>
                </div>
            </div>
        </section>

        <section class="landing-pick-section landing-reveal" aria-label="MNB Resort photo gallery">
            <div class="landing-pick-heading"><div><span class="landing-section-kicker">PHOTOS FROM PAPAYA, NASUGBU</span><h2>A look around <em>MNB Resort.</em></h2></div><div class="landing-carousel-controls"><span>SWIPE TO EXPLORE</span><div><button type="button" aria-label="Previous photos" onclick="scrollLandingCards(-1)">←</button><button type="button" aria-label="Next photos" onclick="scrollLandingCards(1)">→</button></div></div></div>
            <div id="landing-destinations" class="landing-destinations">
                <button class="landing-destination-card landing-destination-beach" type="button" aria-label="View photo of the Papaya coastline, hills, and flags" onclick="openLandingPhoto('images/resort/landing_first_view.jpg','Papaya coastline with hills and colorful flags')"><span class="landing-card-number">01 / COASTLINE</span><span class="landing-card-name">PAPAYA<br>SHORE</span><span class="landing-card-arrow" aria-hidden="true">↗</span></button>
                <button class="landing-destination-card landing-destination-suite" type="button" aria-label="View photo of the resort pool and cottages" onclick="openLandingPhoto('images/resort/beachfront.jpg','Resort pool, cottages, and garden')"><span class="landing-card-number">02 / POOLSIDE</span><span class="landing-card-name">POOL &<br>COTTAGES</span><span class="landing-card-arrow" aria-hidden="true">↗</span></button>
                <button class="landing-destination-card landing-destination-garden" type="button" aria-label="View photo of the MNB Resort entrance sign" onclick="openLandingPhoto('images/resort/login_page_bg.jpg','MNB Resort entrance sign and outdoor seating')"><span class="landing-card-number">03 / RESORT ENTRANCE</span><span class="landing-card-name">MNB RESORT<br>SIGN</span><span class="landing-card-arrow" aria-hidden="true">↗</span></button>
                <button class="landing-destination-card landing-destination-picnic" type="button" aria-label="View photo of the open-air nipa hut dining area" onclick="openLandingPhoto('images/resort/888096260_4511499615730299_4027688475139904702_n.jpg','Open-air nipa hut with a bamboo dining table')"><span class="landing-card-number">04 / OPEN AIR</span><span class="landing-card-name">NIPA-HUT<br>DINING</span><span class="landing-card-arrow" aria-hidden="true">↗</span></button>
            </div>
        </section>

        <div class="landing-trust-strip" aria-label="Resort highlights"><span>BEACH ACCESS</span><i></i><span>ROOMS & COTTAGES</span><i></i><span>SWIMMING</span><i></i><span>EVENT SPACE</span></div>

        <section id="stay" class="landing-stay-section">
            <div class="landing-section-heading">
                <div>
                    <span class="landing-section-kicker">STAY A LITTLE CLOSER TO THE GOOD LIFE</span>
                    <h2>Find your kind of <em>escape.</em></h2>
                </div>
                <p>Photos of the resort pool, seaside seating, and open-air nipa hut dining area.</p>
            </div>
            <div class="landing-stay-grid">
                <article class="landing-stay-card">
                    <div class="landing-stay-art landing-stay-art-pool"><span>01 / POOLSIDE</span><button class="landing-photo-open" type="button" aria-label="View resort pool, cottages, and garden photo" onclick="openLandingPhoto('images/resort/beachfront.jpg','Resort pool, cottages, and garden')">View photo <b aria-hidden="true">↗</b></button></div>
                    <div class="landing-stay-copy"><span>POOL & GARDEN</span><h3>Resort pool and cottages</h3><p>The swimming pool, landscaped grounds, and cottages beside the bay.</p></div>
                </article>
                <article class="landing-stay-card">
                    <div class="landing-stay-art landing-stay-art-seating"><span>02 / BY THE BAY</span><button class="landing-photo-open" type="button" aria-label="View outdoor wooden seating beside the pool and bay" onclick="openLandingPhoto('images/resort/886892650_1138342398733462_7079128441454523868_n.jpg','Outdoor wooden seating beside the pool and bay')">View photo <b aria-hidden="true">↗</b></button></div>
                    <div class="landing-stay-copy"><span>OUTDOOR SEATING</span><h3>Seaside table and chairs</h3><p>Wooden outdoor seating with a view toward the pool and the bay.</p></div>
                </article>
                <article class="landing-stay-card">
                    <div class="landing-stay-art landing-stay-art-nipa"><span>03 / OPEN AIR</span><button class="landing-photo-open" type="button" aria-label="View open-air nipa hut with bamboo dining table" onclick="openLandingPhoto('images/resort/888096260_4511499615730299_4027688475139904702_n.jpg','Open-air nipa hut with a bamboo dining table')">View photo <b aria-hidden="true">↗</b></button></div>
                    <div class="landing-stay-copy"><span>SHADED DINING AREA</span><h3>Open-air nipa hut</h3><p>A shaded nipa hut with a long bamboo table and garden surroundings.</p></div>
                </article>
            </div>
        </section>

        <section id="experiences" class="landing-feature-section landing-reveal">
            <div class="landing-feature-heading"><span class="landing-section-kicker">A LITTLE SOMETHING FOR EVERY KIND OF DAY</span><h2>Make the most of<br><em>your time away.</em></h2></div>
            <div class="landing-feature-grid">
                <article class="landing-feature-card"><span>01</span><b>Room to unwind</b><p>Choose from guest rooms, family suites, and cottages.</p><i aria-hidden="true">⌂</i></article>
                <article class="landing-feature-card"><span>02</span><b>Time by the water</b><p>Enjoy beach access and swimming during your stay.</p><i aria-hidden="true">⌁</i></article>
                <article class="landing-feature-card"><span>03</span><b>Space to gather</b><p>Plan an easygoing visit with your favorite people.</p><i aria-hidden="true">✳</i></article>
                <article class="landing-feature-card"><span>04</span><b>Help when you need it</b><p>Keep your booking details and messages together.</p><i aria-hidden="true">↗</i></article>
            </div>
        </section>

        <section class="landing-story-band landing-reveal">
            <div><span class="landing-section-kicker">YOUR COASTAL RESET</span><h2>Slow mornings.<br><em>Longer moments.</em></h2><p>Trade the rush for fresh air, time together, and a little more room to breathe in Papaya, Nasugbu.</p><button class="landing-primary" type="button" onclick="openAuth(1)">Plan your getaway <span aria-hidden="true">→</span></button></div>
            <div class="landing-story-photo" role="img" aria-label="MNB Resort entrance sign beside outdoor seating and greenery"></div>
        </section>

        <section id="experience" class="landing-experience">
            <div class="landing-experience-copy">
                <span class="landing-section-kicker">LESS PLANNING, MORE GETAWAY</span>
                <h2>Your next stay,<br><em>made simple.</em></h2>
                <p>Explore the available rooms, choose your dates, and keep your reservations together in one place.</p>
                <button class="landing-primary" type="button" onclick="openAuth(1)">Start planning <span aria-hidden="true">→</span></button>
            </div>
            <div class="landing-experience-points">
                <div><span>01</span><p><b>Explore your options</b><small>See resort stays and room details.</small></p><span aria-hidden="true">↗</span></div>
                <div><span>02</span><p><b>Choose your dates</b><small>Find a stay that fits your plans.</small></p><span aria-hidden="true">↗</span></div>
                <div><span>03</span><p><b>Keep it all together</b><small>Manage bookings from your account.</small></p><span aria-hidden="true">↗</span></div>
            </div>
        </section>

        <section class="landing-final-cta">
            <span class="landing-section-kicker">PAPAYA · NASUGBU · BATANGAS</span>
            <h2>A little time away<br>can go a long way.</h2>
            <button class="landing-primary" type="button" onclick="openAuth(1)">Find your stay <span aria-hidden="true">→</span></button>
        </section>

        <section class="landing-faq-section landing-reveal" id="questions">
            <div class="landing-faq-heading"><span class="landing-section-kicker">GOOD TO KNOW</span><h2>Questions before<br><em>you get away?</em></h2><p>Here are a few helpful details for planning your visit.</p></div>
            <div class="landing-faq-list">
                <details><summary>What kinds of stays can I book?<span>+</span></summary><p>Explore guest rooms, family suites, garden cottages, and picnic cottages. Availability appears after you choose dates.</p></details>
                <details><summary>How do I know if my booking is confirmed?<span>+</span></summary><p>Check My Bookings and Notifications in your account. Staff confirmation also sends a notification.</p></details>
                <details><summary>Where can I find my booking QR code?<span>+</span></summary><p>Open Receipt & QR from My Bookings after your reservation is confirmed.</p></details>
                <details><summary>Can I contact the resort about my stay?<span>+</span></summary><p>Log in and use Messages to coordinate details with resort staff.</p></details>
            </div>
        </section>
        <footer class="site-legal landing-footer">
            <div class="site-legal-inner">
                <div class="site-legal-intro">
                    <a class="site-legal-brand" href="#home" aria-label="MNB Resort home"><span class="site-legal-mark" aria-hidden="true">M</span><span>MNB <span class="site-legal-brand-light">Resort</span></span></a>
                    <p class="site-legal-caption">Your coastal escape in Papaya, Nasugbu. Slow down, make memories, and enjoy a little more time by the sea.</p>
                </div>
                <nav class="site-legal-links" aria-label="Footer navigation">
                    <div class="site-legal-group">
                        <span class="site-legal-heading">NAVIGATE</span>
                        <a href="#home">Home</a>
                        <a href="#stay">Stays</a>
                        <a href="#experiences">Explore</a>
                        <a href="#experience">About us</a>
                        <a href="#questions">FAQs</a>
                    </div>
                    <div class="site-legal-group">
                        <span class="site-legal-heading">MY ACCOUNT</span>
                        <button type="button" onclick="openAuth(0)">Sign in</button>
                        <button type="button" onclick="openAuth(1)">Create account</button>
                        <a href="{{ route('privacy') }}">Privacy policy</a>
                        <a href="{{ route('terms') }}">Terms of service</a>
                    </div>
                    <div class="site-legal-group site-legal-contact">
                        <span class="site-legal-heading">GET IN TOUCH</span>
                        <a class="site-legal-location" href="https://maps.google.com/?q=MNB+Resort+Papaya+Nasugbu+Batangas" target="_blank" rel="noopener">
                            <span aria-hidden="true">⌖</span><span>MNB Resort<br>Papaya, Nasugbu, Batangas</span>
                        </a>
                        <p>Questions about your stay? Sign in to contact our resort staff about your booking.</p>
                        <button class="site-legal-contact-link" type="button" onclick="openAuth(0)">Sign in to contact resort staff <span aria-hidden="true">→</span></button>
                        <a class="site-legal-contact-link" href="{{ route('refund-policy') }}">Booking and cancellation information <span aria-hidden="true">→</span></a>
                        <div class="site-legal-motto"><b>MAKE ROOM TO SLOW DOWN.</b><small>Your coastal escape · MNB Resort</small></div>
                    </div>
                </nav>
            </div>
            <div class="site-legal-bottom"><span>© {{ date('Y') }} MNB Resort. All rights reserved.</span><span><a href="{{ route('cookie-policy') }}">Cookie policy</a><button type="button" id="cookie-settings">Cookie settings</button></span></div>
        </footer>
    </div>

    <div id="auth" class="center auth-shell {{ session('google_error') ? '' : 'hidden' }}">
        <div class="authbox row g-0 container-fluid">
            <section class="auth-visual col-lg-7">
                <div class="auth-brand"><span class="auth-brand-mark">M</span> MNB <span>Resort</span></div>
                <div class="auth-story">
                    <span class="auth-eyebrow">PAPAYA · NASUGBU · BATANGAS</span>
                    <h1>Your tropical escape<br>starts here.</h1>
                    <p>Slow down, breathe in the sea air, and make room for a better kind of getaway.</p>
                    <small>Made for your next memorable stay</small>
                </div>
            </section>
            <section class="auth-content col-lg-5">
            <div class="auth-main">
                <button class="auth-back" type="button" onclick="closeAuth()">← Back to the resort</button>
                <div class="auth-heading"><span class="auth-kicker">WELCOME TO MNB RESORT</span><h2 id="authTitle">Welcome back</h2><p class="mut" id="authSubtitle">Log in to plan your next escape.</p></div>
                <div class="tabs"><a id="tl" class="on" onclick="tab(0)">Log in</a><a id="tr" onclick="tab(1)">Register</a>
                </div>
                <div id="authError" class="auth-error hidden" role="alert" aria-live="assertive"></div>
                <div id="fr" class="hidden">
                    <input id="ruser" autocomplete="username" maxlength="32" placeholder="Username" oninput="clearAuthError()">
                    <input id="rfirst" autocomplete="given-name" maxlength="50" placeholder="First name" oninput="clearAuthError()">
                    <input id="rsurname" autocomplete="family-name" maxlength="50" placeholder="Surname" oninput="clearAuthError()">
                    <input id="rph" autocomplete="tel" maxlength="20" placeholder="Phone" oninput="clearAuthError()">
                </div>
                <input id="em" type="email" autocomplete="email" placeholder="Email" oninput="clearAuthError()">
                <div class="auth-password-control">
                    <input id="pw" type="password" autocomplete="current-password" placeholder="Password" oninput="clearAuthError()"
                        onkeydown="event.key=='Enter'&&authGo()">
                    <button id="pwToggle" class="auth-password-toggle" type="button" aria-label="Show password" aria-controls="pw" aria-pressed="false" onclick="togglePasswordVisibility()">
                        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                </div>
                <label class="registration-consent"><input id="guardianConsent" type="checkbox" onchange="clearAuthError()"><span>I am 18 or older, or a parent or legal guardian registering for a minor. I agree to the <a href="{{ route('terms') }}" target="_blank" rel="noopener">Terms</a> and acknowledge the <a href="{{ route('privacy') }}" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
                <input id="authOtp" class="hidden" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit email verification code" onkeydown="event.key=='Enter'&&authGo()">
                <button type="button" class="btn" onclick="authGo()" id="ab">Log in</button>
                <button type="button" class="btn ghost" onclick="forgotPassword()" id="forgotBtn">Forgot password?</button>
                <a id="googleLogin" class="btn auth-google" href="{{ route('google.redirect') }}" aria-label="Continue with Google"><svg class="google-mark" aria-hidden="true" viewBox="0 0 64 64"><defs><linearGradient id="googleTile" x1=".12" y1="0" x2=".88" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f0f0f0"/><stop offset="1" stop-color="#e2e2e2"/></linearGradient><linearGradient id="googleGloss" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".94"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="googleShadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".22"/></filter></defs><rect x="2" y="2" width="60" height="60" rx="17" fill="url(#googleTile)" stroke="#e8e8e8" filter="url(#googleShadow)"/><path d="M15 10c4-5 30-7 38 0 5 4 8 12 5 16-2 3-6 1-10-2-7-6-18-9-31-7-6 1-8-3-2-7Z" fill="url(#googleGloss)"/><g transform="translate(8 8) scale(1)"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></g></svg>Continue with Google</a>
            </div>

            <div id="otpPanel" class="otp-panel hidden" aria-live="polite">
                <div class="otp-brand">MNB <span>Resort</span></div>
                <h2>Check your email</h2>
                <p>We sent a 6-digit verification code to <strong id="otpEmailText">your@email.com</strong></p>
                <div class="otp-digits" aria-label="One-time password input">
                    <input id="otpDigit1" class="otp-box" maxlength="1" inputmode="numeric" aria-label="Digit 1" />
                    <input id="otpDigit2" class="otp-box" maxlength="1" inputmode="numeric" aria-label="Digit 2" />
                    <input id="otpDigit3" class="otp-box" maxlength="1" inputmode="numeric" aria-label="Digit 3" />
                    <input id="otpDigit4" class="otp-box" maxlength="1" inputmode="numeric" aria-label="Digit 4" />
                    <input id="otpDigit5" class="otp-box" maxlength="1" inputmode="numeric" aria-label="Digit 5" />
                    <input id="otpDigit6" class="otp-box" maxlength="1" inputmode="numeric" aria-label="Digit 6" />
                </div>
                <div class="otp-timer">Code expires in <span id="otpExpiresText">09:47</span></div>
                <div class="otp-actions">
                    <button type="button" class="btn otp-submit" id="otpVerifyButton" onclick="authGo()">VERIFY ACCOUNT</button>
                    <button type="button" class="btn otp-resend-button" id="otpResendButton" disabled onclick="resendRegisterOtp()">RESEND CODE</button>
                </div>
                <a href="#" class="otp-back" onclick="event.preventDefault(); returnToAuthUi();">← Back to Create Account</a>
            </div>
            </section>
        </div>
    </div>
    @if (session('google_error'))
        <span id="googleAuthError" class="hidden">{{ session('google_error') }}</span>
    @endif
    @if (session('google_signin'))
        <span id="googleSignInNotice" class="hidden" data-name="{{ session('google_signin.full_name') }}" data-email="{{ session('google_signin.email') }}"></span>
    @endif
    <div id="app" class="wrap hidden">
        <header class="n top">
            <div class="logo">MNB<span>Resort</span></div>
            <div class="grow"></div><button class="rb" id="nb" onclick="toggleNotificationPopover()" title="Notifications" aria-expanded="false"></button>
            <button class="rb" id="tb" onclick="theme()" title="Dark mode" aria-label="Toggle dark mode"></button><button class="rb" id="pb" onclick="go('profile')"
                title="Profile" aria-label="Open profile"></button><button class="rb" id="lb" onclick="logout()" title="Log out" aria-label="Log out"></button>
        </header>
        <div class="shell">
            <aside id="side" class="side n"></aside>
            <main id="main" class="g"></main>
        </div>
        <div id="notificationPopover" class="notification-popover" hidden aria-live="polite"></div>
        <div id="chatWidget" class="chat-widget" aria-live="polite">
            <section id="chatWidgetPanel" class="chat-widget-panel" hidden>
                <header class="chat-widget-header">
                    <div class="chat-widget-contact"><span class="chat-widget-eyebrow">MESSAGES</span><div class="chat-widget-contact-line"><b id="chatWidgetTitle">MNB Resort</b><label id="chatWidgetGuestChannelWrap" class="chat-widget-guest-channel" hidden><select id="chatWidgetChannel" aria-label="Send message to" onchange="setChatWidgetChannel(this.value)"></select></label></div></div>
                    <div class="chat-widget-actions"><button type="button" class="chat-widget-expand" onclick="toggleChatWidget(false);go('msg')" title="Open Messages" aria-label="Open Messages page"><?= '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7"/></svg>' ?></button><button type="button" class="chat-widget-close" onclick="toggleChatWidget(false)" title="Close" aria-label="Close chat">×</button></div>
                </header>
                <aside id="chatWidgetSidebar" class="chat-widget-sidebar"><div id="chatWidgetChannelWrap" class="chat-widget-channel" hidden></div><div id="chatWidgetThreads" class="chat-widget-threads"></div></aside>
                <div id="chatWidgetMessages" class="chat-widget-messages"></div>
                <div class="chat-widget-compose"><input id="chatWidgetInput" maxlength="1000" placeholder="Type a message" onkeydown="event.key==='Enter'&&sendChatWidgetMessage()"><button type="button" onclick="sendChatWidgetMessage()" aria-label="Send message"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg></button></div>
            </section>
            <button id="chatWidgetLauncher" class="chat-widget-launcher" type="button" onclick="toggleChatWidget()" title="Open messages" aria-label="Open messages">
                <span aria-hidden="true"><?= '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>' ?></span><em id="chatWidgetUnread" hidden></em>
            </button>
        </div>
        <footer class="app-footer">
            <span>© {{ date('Y') }} MNB Resort. All rights reserved.</span>
            <span>Papaya, Nasugbu, Batangas · Your coastal escape.</span>
        </footer>
    </div>
    <section id="cookie-banner" class="cookie-banner" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-description" hidden>
        <div class="cookie-mark" aria-hidden="true">✦</div>
        <p class="cookie-eyebrow">YOUR PRIVACY MATTERS</p>
        <h2 id="cookie-title">A little note about cookies</h2>
        <p id="cookie-description">We use essential session cookies to keep your account secure and the booking system working. We don’t use advertising or analytics cookies.</p>
        <a class="cookie-policy-link" href="{{ route('cookie-policy') }}">Read our cookie policy <span aria-hidden="true">→</span></a>
        <div class="cookie-actions"><button type="button" id="cookie-essential">Continue with essential cookies</button></div>
    </section>
    <script defer src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
    <script defer src="https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js"></script>
    <script src="app.js?v={{ filemtime(public_path('app.js')) }}"></script>
</body>

</html>
