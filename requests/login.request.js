import http from 'k6/http';

export default class LoginRequest {     
    #token

    access(user, password) {
        let response = http.post(`${Utils.getBaseUrl()}/login`, JSON.stringify({
            "email": user,
            "password": password
        }), {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json ' }
        })
        }       
}