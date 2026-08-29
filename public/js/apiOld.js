const baseUrl = "http://localhost:3000";
//#region LOGIN
function checkLogin() {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
        return window.location.href = "/login";
    }
    return token;
}

async function login(checked) {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const url = baseUrl+'/users/login';
    const params = new URLSearchParams({
        email: email,
        password: password
    });
    const response = await fetch(url, {
        method: "POST",
        body: params
    });
    if (!response.ok) {
        const message = await response.text();
        alert(message);
        return;
    }
    const data = await response.json();
    if(checked) localStorage.setItem("token", data.token);
    else sessionStorage.setItem("token", data.token);
    window.location.href = "/";
}

async function getProfile() {
    const url = baseUrl+'/users/me';
    const token = checkLogin();
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    localStorage.setItem("user", JSON.stringify(data));
    setProfile();
}

async function setProfile(){
    const user = localStorage.getItem("user");
    if(!user){
        return getProfile(checkLogin());
    }
    const username =  document.getElementById('username');
    username.innerHTML = JSON.parse(user).name;
}

function logout() {
    localStorage.clear();
    window.location.href = "/login";
}

function setLogout(){
    const logoutbutton = document.getElementById("logout");
    logoutbutton.addEventListener('click', function (event) {
        event.preventDefault(); //CRITICAL: Stops the page from refreshing/redirecting
        logout();
      });
}
//#endregion

//#region CHECKIN
async function getCheckin() {
    const url = baseUrl+'/checkin';
    const token = checkLogin();
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });
    
    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    return data;
}
//#endregion

//#region VOUCHERS
async function getVouchers() {
    const url = baseUrl+'/vouchers';
    const token = checkLogin();
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    return data;
}

async function getVoucherById(id){
    const url = baseUrl+'/vouchers/'+id;
    const token = checkLogin();
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    return data;
}

async function assignEditForm(id){
    const data = await getVoucherById(id);
    const form = document.getElementById('editvoucher');
    form.dataset.voucherId = id;
    const voucherName = document.getElementById('vouchername');
    const voucherStock = document.getElementById('voucherstock');
    const expired = document.getElementById('expired');
    const voucherimg = document.getElementById('voucherimg');
    // const validat = document.getElementById('validat');
    // const terms = document.getElementById('terms');

    console.log(data[0]);
    voucherName.value = data[0].name;
    voucherStock.value = data[0].remaining;
    expired.value = data[0].expiredAt;
    voucherimg.src = baseUrl+'/'+data[0].image;
    // validat.value = data[0].validAt;
    // terms.value = data[0].terms;
}

function setDate(date){
    const datetime = date.split(' ');
    const [year, month, day] = datetime.length > 1 ? datetime[0].split("-") : date.split("-");
    const hour = datetime.length > 1 ? datetime[1].split("-") : "";
    return `${day}/${month}/${year} ${hour}`;
}

async function addVoucher(voucherform) {
    console.log('CREATING VOUCHER');
    const url = baseUrl+'/vouchers'
    const token = checkLogin();
    const form = new FormData(voucherform);
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer ' + token
        },
        body: form,
    });
    if(!res.ok){
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        return alert(message);
    }
    window.location.href = "/vouchers";
}

async function updateVoucher(id,voucherForm) {
    console.log('UPDATING VOUCHER');
    const url = baseUrl+'/vouchers/'+id;
    const token = checkLogin();
    const form = new FormData(voucherForm);
    const res = await fetch(url, {
        method: 'PUT',
        headers:{
            'Authorization': 'Bearer '+ token
        },
        body: form
    });
    if(!res.ok){
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        return alert(message);
    }
    window.location.href = baseUrl+'/vouchers';
}

//#endregion

//#region VOUCHERCODES
async function getVoucherCodes() {
    const url = baseUrl+'/vouchercodes';
    const token = checkLogin();
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    return data;
}

async function getVoucherCodeById(id) {
    const url = baseUrl+'/vouchercodes/'+id;
    const token = checkLogin();
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    return data;
}

async function useCode(id){
    const url = baseUrl+'/vouchercodes/use/'+id;
    const token = checkLogin();
    const params = new URLSearchParams({
        used: 1
    });
    const res = await fetch(url, {
        method: 'PUT',
        headers: {
            'Authorization': 'Bearer ' + token
        }
    });

    if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login";
            return;
        }
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    // window.location.href = "/vouchercodes";
    window.location.reload();

}
//#endregion

//#region ANALYTICS
async function getAnalytics() {
    const url = baseUrl+'/dashboard';
    const res = await fetch(url, {
        method: 'GET'
    });

    if (!res.ok) {
        const message = await res.text();
        alert(message);
        return;
    }
    const data = await res.json();
    return data;
}

async function setDashboard(){
    const visitor = document.getElementById("visitorCount");
    const register = document.getElementById("registerCount");
    const vcreated = document.getElementById("createdCount");
    const vclaimed = document.getElementById("claimedCount");
    const vredeemed = document.getElementById("redeemedCount");
    const vremain = document.getElementById("remainCount");

    const data = await getAnalytics();
    visitor.innerText = data[0].visitors;
    register.innerText = data[0].registrations;
    vcreated.innerText = data[0].created;
    vclaimed.innerText = data[0].claimed;
    vredeemed.innerText = data[0].redeemed;
    vremain.innerText = data[0].remaining;
}

async function visit() {
    const id = localStorage.getItem("visitorId") ? localStorage.getItem("visitorId") : crypto.randomUUID();
    console.log(id);
    const url = baseUrl+'/dashboard/visit';
    const res = await fetch(url, {
        method: 'POST',
        body: new URLSearchParams({
            visitorId: id
        })
    });

    if(!res.ok){
        const message = await res.text();
        alert(message);
        return;
    }
    localStorage.setItem("visitorId", id);
}
//#endregion