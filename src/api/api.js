import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/api/login',
    method: 'post',
    data
  })
}

export function logout() {
  return request({
    url: '/api/logout',
    method: 'post'
  })
}

export function register(data) {
  return request({
    url: '/api/register',
    method: 'post',
    data
  })
}


export function getmainpage() {
  return request({
    url: '/api/mainpage',
    method: 'get'
  })
}