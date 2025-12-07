import { check, sleep } from 'k6';
import http from 'k6/http'

export const options = {
    stages: [
        { duration: '15s', target: 500},
        { duration: '15s', target: 500},
        { duration: '15s', target: 1000},
        { duration: '15s', target: 1000},
        { duration: '15s', target: 2500},
        { duration: '15s', target: 2500},
        { duration: '15s', target: 5000},
        { duration: '30s', target: 5000},
        { duration: '30s', target: 0}
    ]
}

export default () => {
    const url = "http://localhost:5001/buyTicket";
    
    const payload = JSON.stringify({
        "flight": "100",
        "day": "25/10/2025",
        "user": 1
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params);
    const checkRes = check(res, {
        'status is 200 or 202': (r) => r.status === 200 || r.status === 202,
    });

    //if (!checkRes) {
    //    console.error(`FALHA | Status: ${res.status} | Erro: ${res.body}`);
    //}
    sleep(1)
}