// ========================================
// AUTENTICAÇÃO E GERENCIAMENTO DE SESSÃO
// ========================================

let currentUser = null;

// Verificar se usuário já está logado ao carregar
document.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
    initializeLoginEvents();
});

// Verificar status de autenticação
function checkAuthStatus() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        redirectToApp();
    }
}

// Redirecionar para app se autenticado
function redirectToApp() {
    if (currentUser) {
        window.location.href = 'index.html';
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

function initializeLoginEvents() {
    // Google Login
    document.getElementById('googleLoginBtn').addEventListener('click', handleGoogleLogin);

    // Facebook Login
    document.getElementById('facebookLoginBtn').addEventListener('click', handleFacebookLogin);

    // Email Login Form
    document.getElementById('emailLoginForm').addEventListener('submit', handleEmailLogin);

    // Toggle Password
    document.getElementById('togglePassword').addEventListener('click', togglePasswordVisibility);

    // Signup Modal
    document.getElementById('signupBtn').addEventListener('click', openSignupModal);
    document.getElementById('closeSignup').addEventListener('click', closeSignupModal);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);

    // Forgot Password Modal
    document.getElementById('forgotPasswordBtn').addEventListener('click', openForgotPasswordModal);
    document.getElementById('closeForgot').addEventListener('click', closeForgotPasswordModal);
    document.getElementById('forgotForm').addEventListener('submit', handleForgotPassword);

    // Close modals ao clicar fora
    document.getElementById('signupModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('signupModal')) {
            closeSignupModal();
        }
    });

    document.getElementById('forgotPasswordModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('forgotPasswordModal')) {
            closeForgotPasswordModal();
        }
    });
}

// ========================================
// GOOGLE LOGIN
// ========================================

function handleGoogleLogin() {
    showLoading();
    
    setTimeout(() => {
        // Simulando login com Google
        const googleUser = {
            id: 'google_' + Math.random().toString(36).substr(2, 9),
            email: `user_${Math.random().toString(36).substr(2, 5)}@gmail.com`,
            name: 'Google User',
            provider: 'google',
            picture: 'https://lh3.googleusercontent.com/a/default-user=s40-c',
            loginDate: new Date().toISOString(),
        };

        loginUser(googleUser);
        showSuccess('Login realizado com sucesso!');
    }, 1500);
}

// ========================================
// FACEBOOK LOGIN
// ========================================

function handleFacebookLogin() {
    showLoading();
    
    setTimeout(() => {
        // Simulando login com Facebook
        const facebookUser = {
            id: 'facebook_' + Math.random().toString(36).substr(2, 9),
            email: `user_${Math.random().toString(36).substr(2, 5)}@facebook.com`,
            name: 'Facebook User',
            provider: 'facebook',
            picture: 'https://platform-lookaside.fbsbx.com/platform/profilepic/scale/?asid=123&height=40&width=40',
            loginDate: new Date().toISOString(),
        };

        loginUser(facebookUser);
        showSuccess('Login realizado com sucesso!');
    }, 1500);
}

// ========================================
// EMAIL LOGIN
// ========================================

function handleEmailLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    showLoading();

    // Validação básica
    if (!email || !password) {
        hideLoading();
        showError('Por favor, preencha todos os campos');
        return;
    }

    // Simulando requisição de autenticação
    setTimeout(() => {
        // Simular banco de dados de usuários
        const users = [
            { email: 'admin@escolas.buss', password: 'admin123' },
            { email: 'teacher@escolas.buss', password: 'teacher123' },
            { email: 'parent@escolas.buss', password: 'parent123' },
        ];

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            const userData = {
                id: 'email_' + Math.random().toString(36).substr(2, 9),
                email: email,
                name: email.split('@')[0],
                provider: 'email',
                rememberMe: rememberMe,
                loginDate: new Date().toISOString(),
            };

            loginUser(userData);
            hideLoading();
            showSuccess('Login realizado com sucesso!');
        } else {
            hideLoading();
            showError('Email ou senha incorretos');
        }
    }, 1000);
}

// ========================================
// SIGNUP
// ========================================

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
        showError('As senhas não correspondem');
        return;
    }

    if (password.length < 6) {
        showError('A senha deve ter no mínimo 6 caracteres');
        return;
    }

    showLoading();

    setTimeout(() => {
        const newUser = {
            id: 'email_' + Math.random().toString(36).substr(2, 9),
            email: email,
            name: name,
            provider: 'email',
            loginDate: new Date().toISOString(),
        };

        loginUser(newUser);
        hideLoading();
        closeSignupModal();
        showSuccess('Conta criada com sucesso!');
    }, 1000);
}

// ========================================
// FORGOT PASSWORD
// ========================================

function handleForgotPassword(event) {
    event.preventDefault();

    const email = document.getElementById('forgotEmail').value;

    showLoading();

    setTimeout(() => {
        hideLoading();
        closeForgotPasswordModal();
        showSuccess('Link de recuperação enviado para ' + email);
    }, 1000);
}

// ========================================
// FUNÇÕES DE AUTENTICAÇÃO
// ========================================

function loginUser(userData) {
    currentUser = userData;
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    // Redirecionar após 2 segundos
    setTimeout(() => {
        redirectToApp();
    }, 2000);
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// ========================================
// FUNÇÕES DE INTERFACCIA
// ========================================

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

function openSignupModal() {
    document.getElementById('signupModal').classList.add('visible');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.remove('visible');
    document.getElementById('signupForm').reset();
}

function openForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').classList.add('visible');
}

function closeForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').classList.remove('visible');
    document.getElementById('forgotForm').reset();
}

// ========================================
// MENSAGENS
// ========================================

function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    document.getElementById('successText').textContent = message;
    successDiv.classList.add('visible');

    setTimeout(() => {
        closeSuccessMessage();
    }, 4000);
}

function closeSuccessMessage() {
    document.getElementById('successMessage').classList.remove('visible');
}

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    document.getElementById('errorText').textContent = message;
    errorDiv.classList.add('visible');

    setTimeout(() => {
        closeErrorMessage();
    }, 4000);
}

function closeErrorMessage() {
    document.getElementById('errorMessage').classList.remove('visible');
}

function showLoading() {
    document.getElementById('loadingLogin').classList.add('visible');
}

function hideLoading() {
    document.getElementById('loadingLogin').classList.remove('visible');
}

// ========================================
// DADOS DE TESTE
// ========================================

/*
CREDENCIAIS PARA TESTE:

1. Admin:
   Email: admin@escolas.buss
   Senha: admin123

2. Professor:
   Email: teacher@escolas.buss
   Senha: teacher123

3. Responsável:
   Email: parent@escolas.buss
   Senha: parent123

Você também pode usar:
- Google Login (simula login)
- Facebook Login (simula login)
- Criar nova conta
*/
