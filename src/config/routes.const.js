export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  CHAT: '/chat',
  CHATBOT: '/chatbot',
  NEW_CHAT: '/new-chat',
  PROFILE: '/profile/:username',
  USERS: '/users',
  profile: (username) => `/profile/${username}`,
}
