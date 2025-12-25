// Types pour l'authentification
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

// Utilitaires de validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
  if (password.length < 6) {
    return { isValid: false, error: 'Le mot de passe doit contenir au moins 6 caractères' };
  }
  if (!/(?=.*[a-z])/.test(password)) {
    return { isValid: false, error: 'Le mot de passe doit contenir au moins une lettre minuscule' };
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    return { isValid: false, error: 'Le mot de passe doit contenir au moins une lettre majuscule' };
  }
  return { isValid: true };
};

export const validateName = (name: string): { isValid: boolean; error?: string } => {
  if (name.trim().length < 2) {
    return { isValid: false, error: 'Le nom doit contenir au moins 2 caractères' };
  }
  return { isValid: true };
};

// Service d'authentification simulé
class AuthService {
  private users: User[] = [
    {
      id: '1',
      name: 'Yudi',
      email: 'yudi@example.com'
    }
  ];

  // Simuler un délai réseau
  private delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await this.delay(1500); // Simuler le délai réseau

    const { email, password } = credentials;

    // Validation des champs
    if (!email || !password) {
      return {
        success: false,
        error: 'Veuillez remplir tous les champs'
      };
    }

    if (!validateEmail(email)) {
      return {
        success: false,
        error: 'Adresse email invalide'
      };
    }

    // Simulation d'authentification
    // Pour les tests, accepter yudi@example.com avec n'importe quel mot de passe
    if (email === 'yudi@example.com') {
      const user = this.users.find(u => u.email === email);
      return {
        success: true,
        user: user
      };
    }

    // Pour les autres emails, simuler une erreur d'authentification
    return {
      success: false,
      error: 'Email ou mot de passe incorrect'
    };
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    await this.delay(2000); // Simuler le délai réseau plus long pour l'inscription

    const { name, email, password, confirmPassword } = data;

    // Validation des champs
    if (!name || !email || !password || !confirmPassword) {
      return {
        success: false,
        error: 'Veuillez remplir tous les champs'
      };
    }

    const nameValidation = validateName(name);
    if (!nameValidation.isValid) {
      return {
        success: false,
        error: nameValidation.error
      };
    }

    if (!validateEmail(email)) {
      return {
        success: false,
        error: 'Adresse email invalide'
      };
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return {
        success: false,
        error: passwordValidation.error
      };
    }

    if (password !== confirmPassword) {
      return {
        success: false,
        error: 'Les mots de passe ne correspondent pas'
      };
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = this.users.find(u => u.email === email);
    if (existingUser) {
      return {
        success: false,
        error: 'Un compte avec cette adresse email existe déjà'
      };
    }

    // Créer un nouvel utilisateur
    const newUser: User = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase().trim()
    };

    this.users.push(newUser);

    return {
      success: true,
      user: newUser
    };
  }

  async logout(): Promise<void> {
    await this.delay(500);
    // Simulation de déconnexion
  }
}

export const authService = new AuthService();
