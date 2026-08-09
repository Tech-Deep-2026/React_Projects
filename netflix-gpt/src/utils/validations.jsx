

export const checkValidateData = (email, password) => {
    const isEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const isPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password);

    if (!isEmailRegex) {
        return { isValid: false, message: "Invalid Email" };
    }
    if (!isPasswordRegex) {
        return { isValid: false, message: "Invalid Password" };
    }
    return null;
};
