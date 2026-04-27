// 关闭所有弹窗
function closeAllPop() {
    document.querySelectorAll('.modal').forEach(item => item.style.display = 'none');
    document.querySelectorAll('.mini-modal').forEach(item => item.style.display = 'none');
}
// × 关闭 → 返回首页
function backToIndex() {
    closeAllPop();
    window.location.href = "main.html";
}
// 返回登录主界面
function backToLogin() {
    closeAllPop();
    document.getElementById('pwdLoginModal').style.display = 'block';
}
// 切换密码登录
function switchPwdLogin() {
    closeAllPop();
    document.getElementById('pwdLoginModal').style.display = 'block';
}
// 打开验证码登录
function showCodeLogin() {
    closeAllPop();
    document.getElementById('codeLoginModal').style.display = 'block';
}
// 打开注册
function showRegister() {
    closeAllPop();
    document.getElementById('registerModal').style.display = 'block';
}
// 打开忘记密码
function showFindPwd() {
    closeAllPop();
    alert("忘记密码功能");
}

// ================== 登录验证码答题 ==================
function openVerifyPop() {
    const phone = document.getElementById('phoneInput').value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert("请输入正确的手机号！");
        return;
    }
    document.getElementById('verifyPop').style.display = 'block';
}
function closeVerifyPop() {
    document.getElementById('verifyPop').style.display = 'none';
}
function checkAnswer() {
    const ans = document.getElementById('answerInput').value.trim();
    if (ans === "58") {
        alert("验证正确，已发送验证码！");
        closeVerifyPop();
        startCountDown();
    } else {
        alert("答案错误！");
    }
}
// 60秒倒计时
function startCountDown() {
    const btn = document.getElementById('getCodeBtn');
    let s = 60;
    btn.disabled = true;
    btn.innerText = s + "秒重获";
    let timer = setInterval(() => {
        s--;
        if (s <= 0) {
            clearInterval(timer);
            btn.disabled = false;
            btn.innerText = "获取验证码";
        } else {
            btn.innerText = s + "秒重获";
        }
    }, 1000);
}

// ================== 注册逻辑 ==================
let registeredUsers = ['user123', 'test666', 'admin888'];
function openRegVerifyPop() {
    const phone = document.getElementById('regPhone').value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert("请输入正确手机号！");
        return;
    }
    document.getElementById('regVerifyPop').style.display = 'block';
}
function closeRegVerifyPop() {
    document.getElementById('regVerifyPop').style.display = 'none';
}
function checkRegAnswer() {
    const ans = document.getElementById('regAnswerInput').value.trim();
    if (ans === "58") {
        alert("验证正确，已发送！");
        closeRegVerifyPop();
        startRegCountDown();
    } else {
        alert("答案错误！");
    }
}
function startRegCountDown() {
    const btn = document.getElementById('regGetCodeBtn');
    let s = 60;
    btn.disabled = true;
    btn.innerText = s + "秒重获";
    let timer = setInterval(() => {
        s--;
        if (s <= 0) {
            clearInterval(timer);
            btn.disabled = false;
            btn.innerText = "获取验证码";
        } else {
            btn.innerText = s + "秒重获";
        }
    }, 1000);
}
// 注册提交
function doRegister() {
    let username = document.getElementById('regUsername').value.trim();
    let pwd = document.getElementById('regPwd').value.trim();
    let pwd2 = document.getElementById('regPwd2').value.trim();
    if (username.length < 6) {
        alert("账户不符合要求！"); return;
    }
    if (username.length > 32) {
        alert("账号名称过长！"); return;
    }
    if (!/^[A-Za-z0-9]+$/.test(username)) {
        alert("账号只能是字母+数字！"); return;
    }
    if (registeredUsers.includes(username)) {
        alert("已有人使用，请更换！"); return;
    }
    if (pwd.length !== 8) {
        alert("密码必须8位！"); return;
    }
    let hasUpper = /[A-Z]/.test(pwd);
    let hasLower = /[a-z]/.test(pwd);
    let hasNum = /[0-9]/.test(pwd);
    if (!hasUpper || !hasLower || !hasNum) {
        alert("密码必须包含：大写+小写+数字！"); return;
    }
    if (pwd !== pwd2) {
        alert("密码不一致！"); return;
    }
    alert("注册成功！请登录！");
    registeredUsers.push(username);
    backToLogin();
}
// 登录判断
function loginCheck() {
    alert("登录成功！");
    window.location.href = "main.html";
}

