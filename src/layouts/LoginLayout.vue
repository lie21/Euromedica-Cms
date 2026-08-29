<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const email = ref(""), password = ref("")
const checked = ref(false);

async function login() {
  let data;
  const params = new URLSearchParams({
        email: email.value,
        password: password.value
    });
  
  try{
    const res = await axios.post("http://localhost:3000/users/login", params);
    data = res.data;
    console.log(res.data);
  }
  catch{
    console.error('Error parsing data', error);
  }
  console.log("TES LOGIN | checked = " +checked.value)

  if(checked) localStorage.setItem("token", data.token);
  else sessionStorage.setItem("token", data.token);
}
</script>

<template>
  <body class="login-page bg-body-secondary">
    <div class="login-box">
      <div class="login-logo">
        <p>Euromedica</p>
      </div>
      <!-- /.login-logo -->
      <div class="card">
        <div class="card-body login-card-body">
          <p class="login-box-msg">Please sign in</p>

          <form id="loginform" @submit.prevent="login()">
            <div class="input-group mb-3">
              <input id="email" type="email" class="form-control" placeholder="Email" v-model="email" />
              <div class="input-group-text">
                <span class="bi bi-envelope"></span>
              </div>
            </div>
            <div class="input-group mb-3">
              <input id="password" type="password" class="form-control" placeholder="Password" v-model="password"/>
              <div class="input-group-text">
                <span class="bi bi-lock-fill"></span>
              </div>
            </div>
            <!--begin::Row-->
            <div class="row">
              <div class="col-8">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" value="" id="remember" v-model="checked"/>
                  <label class="form-check-label" for="flexCheckDefault"> Remember Me </label>
                </div>
              </div>
              <!-- /.col -->
              <div class="col-4">
                <div class="d-grid gap-2">
                  <button type="submit" class="btn btn-primary">Sign In</button>
                </div>
              </div>
              <!-- /.col -->
            </div>
            <!--end::Row-->
          </form>
        </div>
        <!-- /.login-card-body -->
      </div>
    </div>
  </body>
</template>