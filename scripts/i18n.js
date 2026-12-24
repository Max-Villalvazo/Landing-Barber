const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Nosotros",
      services: "Servicios",
      catalog: "Catálogo",
      contact: "Contacto",
      book: "Reservar"
    },
    hero: {
      sub: "Barbería en Villa de Álvarez, Colima",
      services: "Ver servicios",
      google: "en Google"
    },
    welcome: {
      title: "Nosotros",
      p: "Somos una barbería enfocada en los detalles, la estructura facial y la imagen personal. El servicio es directo, profesional y natural."
    },
    services: {
      title: "Servicios",
      haircut_title: "Corte de Cabello",
      haircut_all: "Corte de cabello (general)",
      haircut_facial: "Limpieza facial",
      haircut_beard: "Barba",
      haircut_kids: "Niños",
      combos_title: "Combos",
      combo_1: "Corte + Facial",
      combo_2: "Corte + Arreglo de barba",
      combo_3: "Corte + Arreglo de barba + Facial",
      currency: "Precios en pesos mexicanos (MXN)."
    },
    catalog: {
      title: "Catálogo",
      cut_1: "Corte peinado hacia atrás con degradado bajo",
      cut_2: "Corte ondulado con degradado en la sien y barba perfilada",
      cut_3: "Diseño de líneas curvas rapado en el costado",
      cut_4: "Corte clásico con degradado medio",
      cut_5: "Barba perfilada con degradado en la patilla",
      cut_6: "Degradado con líneas rapadas hacia la nuca",
      cut_7: "Corte ondulado con barba corta"
    },
    feedback: {
      title: "Reseñas",
      review_1: "\"Buena atención\"",
      review_2: "\"Me gustó mucho la personalización de los servicios\"",
      review_3: "\"Me encantó el seguimiento que le da a cada corte.\""
    },
    findus: {
      title: "Encuéntranos",
      hours_title: "Horario",
      weekdays: "Lunes a viernes",
      saturday: "Sábado",
      holidays: "Domingos y festivos",
      closed: "Cerrado",
      appointment: "Reservar una cita",
      open: "Abierto hasta las {time}",
      later: "Hoy abrimos a las {time}",
      tomorrow: "Abrimos mañana a las {time}",
      next: "Abrimos el {day} a las {time}"
    },
    book: {
      title: "Solicita tu cita",
      note: "Tu cita queda confirmada cuando te respondamos por WhatsApp.",
      service: "Servicio",
      day: "Día",
      time: "Hora",
      choose: "Elegir",
      day_first: "Primero elige el día",
      send: "Enviar por WhatsApp",
      pick: "Elige servicio, día y hora.",
      today: "Hoy",
      tomorrow: "Mañana",
      message: "Hola, quiero agendar: {service}, el {date} a las {time}."
    },
    footer: {
      made_by: "Hecho por"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      catalog: "Catalogue",
      contact: "Contact",
      book: "Book"
    },
    hero: {
      sub: "Barbershop in Villa de Álvarez, Colima",
      services: "View services",
      google: "on Google"
    },
    welcome: {
      title: "About",
      p: "We're a barbershop focused on details, facial structure, and personal image. The service is direct, professional, and natural."
    },
    services: {
      title: "Services",
      haircut_title: "Haircut",
      haircut_all: "Haircut (all)",
      haircut_facial: "Face Facial",
      haircut_beard: "Beard Trim",
      haircut_kids: "Kids",
      combos_title: "Combos",
      combo_1: "Haircut + Face facial",
      combo_2: "Haircut + Beard Trim",
      combo_3: "Haircut + Beard Trim + Face Facial",
      currency: "Prices in Mexican pesos (MXN)."
    },
    catalog: {
      title: "Catalogue",
      cut_1: "Slicked-back cut with a low fade",
      cut_2: "Wavy cut with a temple fade and lined-up beard",
      cut_3: "Curved line design shaved into the side",
      cut_4: "Classic cut with a mid fade",
      cut_5: "Lined-up beard with a faded sideburn",
      cut_6: "Fade with shaved lines towards the nape",
      cut_7: "Wavy cut with a short beard"
    },
    feedback: {
      title: "Reviews",
      review_1: "\"Good attention\"",
      review_2: "\"I really liked the personalization of the services\"",
      review_3: "\"I loved the follow-up given to each cut.\""
    },
    findus: {
      title: "Find us",
      hours_title: "Hours",
      weekdays: "Monday to Friday",
      saturday: "Saturday",
      holidays: "Sundays and public holidays",
      closed: "Closed",
      appointment: "Book an appointment",
      open: "Open until {time}",
      later: "Opens today at {time}",
      tomorrow: "Opens tomorrow at {time}",
      next: "Opens {day} at {time}"
    },
    book: {
      title: "Request your appointment",
      note: "Your appointment is confirmed once we reply on WhatsApp.",
      service: "Service",
      day: "Day",
      time: "Time",
      choose: "Choose",
      day_first: "Choose a day first",
      send: "Send on WhatsApp",
      pick: "Choose a service, day and time.",
      today: "Today",
      tomorrow: "Tomorrow",
      message: "Hi, I'd like to book: {service}, on {date} at {time}."
    },
    footer: {
      made_by: "Made by"
    }
  }
};

let currentLang = 'es';

function getNestedTranslation(obj, path) {
  return path.split('.').reduce((prev, curr) => prev ? prev[curr] : null, obj);
}

function updateContent() {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    const translation = getNestedTranslation(translations[currentLang], key);
    if (translation !== undefined && translation !== null) {
      if (element.getAttribute('data-i18n-html') === 'true') {
        element.innerHTML = translation;
      } else {
        element.textContent = translation;
      }
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(img => {
    img.alt = getNestedTranslation(translations[currentLang], img.dataset.i18nAlt) || img.alt;
  });

  // Update language toggle button text and aria-label
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.textContent = currentLang.toUpperCase();
    langToggle.setAttribute('aria-label', `Switch language (current: ${currentLang.toUpperCase()})`);
    langToggle.setAttribute('title', `Switch language (current: ${currentLang.toUpperCase()})`);
  }

  // Set html lang attribute
  document.documentElement.setAttribute('lang', currentLang);
  document.dispatchEvent(new Event('langchange'));
}

function toggleLanguage() {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  localStorage.setItem('bs-lang', currentLang);
  updateContent();
}

function initLanguage() {
  const savedLang = localStorage.getItem('bs-lang');
  if (savedLang && (savedLang === 'es' || savedLang === 'en')) {
    currentLang = savedLang;
  } else {
    // Default to Spanish when there's no saved preference
    currentLang = 'es';
    localStorage.setItem('bs-lang', currentLang);
  }

  // Bind click event to toggle button
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }

  updateContent();
}

// Initialise language when DOM content is loaded
document.addEventListener('DOMContentLoaded', initLanguage);
