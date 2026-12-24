export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    VERIFY_LOGIN_OTP: "/auth/verify_login_otp",
    REFRESH_TOKEN: "/auth/refresh_token",
    REQUEST_OTP: "/mail/requestOtp",
  },
  GALLERY: {
    GET_ALL: "/data/gallery",
    UPLOAD: "/data/gallery",
    DELETE: (id: string) => `/data/gallery/${id}`,
  },
  SHRINGAR: {
    GET: "/data/shringar",
    UPLOAD: "/data/shringar",
  },
  HERO: {
    GET_PUBLISHED: "/hero",
    GET_ALL: "/hero/all",
    CREATE: "/hero",
    REORDER: "/hero/reorder",
    UPDATE: (id: string) => `/hero/${id}`,
    DELETE: (id: string) => `/hero/${id}`,
  },
  EVENTS: {
    GET_PUBLISHED: "/events",
    GET_ALL: "/events/all",
    CREATE: "/events",
    UPDATE: (id: string) => `/events/${id}`,
    DELETE: (id: string) => `/events/${id}`,
  },
} as const;
