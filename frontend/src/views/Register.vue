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
            Create Your Account 🚀
          </p>
        </div>

        <div class="card shadow border-0 rounded-4">

          <div class="card-body p-4">

            <h3 class="text-center mb-4">
              Register
            </h3>

            <form @submit.prevent="register">

              <div class="mb-3">
                <label class="form-label">
                  Nama Lengkap
                </label>

                <input
                  v-model="form.name"
                  type="text"
                  class="form-control"
                  placeholder="Masukkan nama lengkap"
                  required
                />
              </div>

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

              <div class="mb-3">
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

              <div class="mb-4">
                <label class="form-label">
                  Konfirmasi Password
                </label>

                <input
                  v-model="form.confirmPassword"
                  type="password"
                  class="form-control"
                  placeholder="Ulangi password"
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

                {{ loading ? "Loading..." : "Register" }}

              </button>

            </form>

            <hr>

            <div class="text-center">
              Sudah punya akun?

              <RouterLink to="/login">
                Login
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

const router = useRouter();

const loading = ref(false);

const form = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

async function register() {

  if (form.password !== form.confirmPassword) {

    return Swal.fire({
      icon: "warning",
      title: "Password tidak sama",
      text: "Pastikan password dan konfirmasi password sama."
    });

  }

  try {

    loading.value = true;

    await api.post("/auth/register", {
      name: form.name,
      email: form.email,
      password: form.password,
    });

    Swal.fire({
      icon: "success",
      title: "Registrasi Berhasil",
      text: "Silakan login menggunakan akun yang baru dibuat.",
      timer: 1800,
      showConfirmButton: false,
    });

    router.push("/login");

  } catch (err) {

    Swal.fire({
      icon: "error",
      title: "Registrasi Gagal",
      text: err.response?.data?.message || "Terjadi kesalahan.",
    });

  } finally {

    loading.value = false;

  }

}
</script>

<style scoped>
body {
  background: #f5f7fb;
}

.card {
  border-radius: 20px;
}

.form-control {
  height: 48px;
}

.btn {
  height: 48px;
  font-weight: 600;
}

img {
  object-fit: contain;
}
</style>