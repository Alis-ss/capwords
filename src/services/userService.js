import service from './api'

export function userLogin(data) {
  return service({
    url: '/user/login',
    method: 'post',
    data: {
      username: data.email,
      email: data.email,
      password: data.password
    }
  })
}

export function userRegister(data) {
  return service({
    url: '/user/register',
    method: 'post',
    data: {
      username: data.email,
      email: data.email,
      password: data.password
    }
  })
}

export function getUserInfo() {
  return service({
    url: '/user/info',
    method: 'get'
  })
}

export function userLogout() {
  return service({
    url: '/user/logout',
    method: 'post'
  })
}
