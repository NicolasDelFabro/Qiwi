export const validatePassword = (password: string): boolean => {
    const passwordRegex = /^(?=.*[A-Z]).{6,}$/;
    return passwordRegex.test(password);
  };
  
  export const getPasswordErrorMessage = (password: string): string | null => {
    if (!password) {
      return "La contraseña no puede estar vacía.";
    }
    if (password.length < 6) {
      return "La contraseña debe tener al menos 6 caracteres.";
    }
    if (!/[A-Z]/.test(password)) {
      return "La contraseña debe incluir al menos una letra mayúscula.";
    }
    return null;
  };