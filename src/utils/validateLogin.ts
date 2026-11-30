interface LoginData {
  email: string
  password: string
}

interface LoginValidation {
  valid: boolean
  message?: string
}

const validateLogin = ({
  email,
  password
}: LoginData): LoginValidation => {

  if (!email.trim()) {
    return {
      valid: false,
      message: 'El correo es obligatorio'
    }
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(email)) {
    return {
      valid: false,
      message: 'Correo inválido'
    }
  }

  if (!password.trim()) {
    return {
      valid: false,
      message: 'La contraseña es obligatoria'
    }
  }

  if (password.length < 6) {
    return {
      valid: false,
      message:
        'La contraseña debe tener mínimo 6 caracteres'
    }
  }

  return {
    valid: true
  }
}

export default validateLogin