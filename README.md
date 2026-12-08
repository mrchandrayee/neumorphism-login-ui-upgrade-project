# Neumorphism Login UI Upgrade

Runnable recreation of the uploaded video **“Neumorphism Login UI Upgrade — HTML | CSS | JS”**.

## UI features
- Side-by-side Basic and Premium login forms (stacked on mobile).
- Neumorphic raised cards and soft-shadow avatar badges.
- Email and password fields with icons.
- Password show/hide toggle.
- Remember me checkbox and Forgot password / Sign up demo links.
- Basic blue login button and premium cyan-to-purple gradient button.
- Client-side email and password validation with inline feedback.

## Run locally
No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
neumorphism-login-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Readable source snippets from the video

The video displays an HTML panel with these readable lines (some portions are small):

```html
<div class="login-card premium-card">
  <form class="login-form premium-form">
    <div class="input-field premium-input">
      <i class="fa-solid fa-lock"></i>
      <input type="password" placeholder="Enter your password">
      <button type="button" class="password-toggle">
        <i class="fa-regular fa-eye-slash"></i>
      </button>
    </div>
    <div class="form-options">
      <label class="remember-option"></label>
      <a href="#">Forgot password?</a>
    </div>
    <button type="submit" class="premium-button">
      <span>Login</span>
    </button>
  </form>
</div>
```

Readable CSS from the video:

```css
.premium-input {
  border: 1px solid #ffffffb8;
  border-radius: 50px;
  background: linear-gradient(145deg, #e8ebfc, #f2f5ff);
  color: #7181a6;
  box-shadow: inset 6px 6px 12px #ccd4f0,
              inset -6px -6px 12px #ffffff;
  transition: all 0.3s ease;
}

.premium-input .password-toggle {
  width: 34px;
  height: 34px;
}

.premium-form .remember-option input:checked {
  background: linear-gradient(135deg, #49b8ff, #873cff);
  box-shadow: 0 4px 10px #7764f455;
}

.premium-button {
  border: 1px solid #ffffff65;
  border-radius: 50px;
  background: linear-gradient(105deg, #43c9ff, #497bff 48%, #9b38ff);
  color: #fff;
  box-shadow: 0 8px 15px #6b72ed4d,
              inset 0 2px 2px #ffffff75,
              inset 0 -3px 5px #5b35d545;
  transition: all 0.3s ease;
}
```

Readable JavaScript behavior in the video: click each `.password-toggle`, find the sibling input, and switch its type between `"password"` and `"text"`.

## Important
This project recreates the visible UI and working interactions. Tiny editor text in the source video is not fully legible, so the snippets above are limited to what can be read reliably. This is not claimed to be a byte-for-byte extraction of the original creator's files.

Login is front-end demo validation only. There is no authentication server, user database, password storage, or real password recovery/signup flow.
