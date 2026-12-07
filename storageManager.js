
export function saveLocal(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("LocalStorage save error:", error);
        return false;
    }
}

export function getLocal(key, fallback = null) {
    try {
        const data = localStorage.getItem(key);
        return data === null ? fallback : JSON.parse(data);
    } catch (error) {
        console.error("LocalStorage read error:", error);
        return fallback;
    }
}

export function removeLocal(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error("LocalStorage remove error:", error);
        return false;
    }
}

export function saveSession(key, value) {
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("SessionStorage save error:", error);
        return false;
    }
}

export function getSession(key, fallback = null) {
    try {
        const data = sessionStorage.getItem(key);
        return data === null ? fallback : JSON.parse(data);
    } catch (error) {
        console.error("SessionStorage read error:", error);
        return fallback;
    }
}

export function removeSession(key) {
    try {
        sessionStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error("SessionStorage remove error:", error);
        return false;
    }
}

export function saveFormDraft(formData) {
    return saveSession("book_form_draft", formData);
}

export function getFormDraft() {
    return getSession("book_form_draft", {
        title: "",
        author: "",
        category: "Fiction"
    });
}

export function clearFormDraft() {
    return removeSession("book_form_draft");
}

