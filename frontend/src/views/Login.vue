<template>
  <div class="container py-5">
    <div class="row justify-content-center align-items-center">

      <div class="col-lg-5 col-md-6">

        <div class="text-center mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            width="90"
            class="mb-3"
          />

          <h1 class="fw-bold text-primary">
            SkillSync
          </h1>

          <p class="text-muted">
            Welcome Back 👋
          </p>
        </div>

        <div class="card shadow border-0 rounded-4">

          <div class="card-body p-4">

            <h3 class="text-center mb-4">
              Login
            </h3>

            <form @submit.prevent="login">

              <div class="mb-3">
                <label class="form-label">
                  Email
                </label>

                <input
                  v-model="form.email"
                  type="email"
                  class="form-control"
                  placeholder="Masukkan email"
                  required
                />
              </div>

              <div class="mb-4">
                <label class="form-label">
                  Password
                </label>

                <input
                  v-model="form.password"
                  type="password"
                  class="form-control"
                  placeholder="Masukkan password"
                  required
                />
              </div>

              <button
                class="btn btn-primary w-100"
                :disabled="loading"
              >

                <span
                  v-if="loading"
                  class="spinner-border spinner-border-sm me-2"
                ></span>

                {{ loading ? "Loading..." : "Login" }}

              </button>

            </form>

            <hr>

            <div class="text-center">

              Belum punya akun?

              <RouterLink to="/register">
                Register
              </RouterLink>

            </div>

          </div>

        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import Swal from "sweetalert2";

import api from "../api/api";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const auth = useAuthStore();

const loading = ref(false);

const form = reactive({
  email: "",
  password: "",
});

async function login() {

  try {

    loading.value = true;

    const response = await api.post("/auth/login", form);

    auth.login({
      token: response.data.token,
      user: response.data.user
    });

    Swal.fire({
      icon: "success",
      title: "Login Berhasil",
      text: `Selamat datang ${response.data.user.name}`,
      timer: 1500,
      showConfirmButton: false
    });

    router.push("/dashboard");

  } catch (err) {

    console.log(err.response?.data);

    Swal.fire({
      icon: "error",
      title: "Login Gagal",
      text: err.response?.data?.message || "Login gagal"
    });

  } finally {

    loading.value = false;

  }

}
</script>

<style scoped>
body{
    background:#f5f7fb;
}

.card{
    border-radius:20px;
}

.form-control{
    height:48px;
}

.btn{
    height:48px;
    font-weight:600;
}

img{
    object-fit:contain;
}
</style>