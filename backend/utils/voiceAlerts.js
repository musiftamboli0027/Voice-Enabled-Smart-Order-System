const voiceTemplates = {
    en: (name, items, total) => `New order received from ${name}. Total amount is ${total} dollars.`,
    hi: (name, items, total) => `${name} से नया ऑर्डर प्राप्त हुआ है। कुल राशि ${total} रुपये है।`,
    mr: (name, items, total) => `${name} कडून नवीन ऑर्डर प्राप्त झाली आहे. एकूण रक्कम ${total} रुपये आहे।`
};

/**
 * Generates an alert message based on language preference
 * @param {string} lang - 'en' | 'hi' | 'mr'
 * @param {object} orderData - { name, total }
 * @returns {string}
 */
exports.generateVoiceAlert = (lang = 'en', { name, total }) => {
    const template = voiceTemplates[lang] || voiceTemplates.en;
    return template(name, null, total);
};
