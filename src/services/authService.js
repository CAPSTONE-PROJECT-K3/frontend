import api, { initializeSanctum } from "./api";
import { unwrap } from "./response";

// Data Akun Dummy untuk simulasi sebelum backend terhubung
export const DUMMY_ACCOUNTS = [
  {
    email: "kontraktor@csms.com",
    password: "password123",
    user: {
      id: 1,
      name: "PT Maju Sejahtera",
      email: "kontraktor@csms.com",
      role: "kontraktor",
      company: "PT Maju Sejahtera",
    },
    redirectTo: "/",
  },
  {
    email: "hse@csms.com",
    password: "password123",
    user: {
      id: 2,
      name: "Hendra Wijaya",
      email: "hse@csms.com",
      role: "hse",
      title: "Ahli Lapangan K3LL",
    },
    redirectTo: "/hse",
  },
  {
    email: "admin@csms.com",
    password: "password123",
    user: {
      id: 3,
      name: "Super Admin CSMS",
      email: "admin@csms.com",
      role: "admin",
      title: "Administrator Sistem",
    },
    redirectTo: "/admin",
  },
];

export async function login(credentials) {
  try {
    await initializeSanctum();
  } catch {
    // Abaikan jika CSRF Sanctum tidak tersedia
  }

  try {
    const response = await api.post("/login", credentials);
    const data = unwrap(response);

    if (data?.token || data?.access_token) {
      localStorage.setItem("access_token", data.token || data.access_token);
    }
    if (data?.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    // FALLBACK: Cek ke Dummy Accounts jika backend offline atau belum siap
    const inputEmail = (credentials.email || "").trim().toLowerCase();
    const inputPassword = credentials.password || "";

    const matchedAccount = DUMMY_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === inputEmail
    );

    if (matchedAccount) {
      if (matchedAccount.password === inputPassword) {
        const dummyToken = `dummy_token_${matchedAccount.user.role}`;
        localStorage.setItem("access_token", dummyToken);
        localStorage.setItem("user", JSON.stringify(matchedAccount.user));
        return {
          token: dummyToken,
          user: matchedAccount.user,
          isDummy: true,
        };
      } else {
        const err = new Error("Kata sandi yang Anda masukkan salah.");
        err.isHandled = true;
        throw err;
      }
    }

    // Jika koneksi server gagal dan email tidak ada di dummy
    if (!error.response || error.code === "ERR_NETWORK") {
      const err = new Error(
        "Kredensial tidak ditemukan. Gunakan salah satu akun dummy (kontraktor@csms.com, hse@csms.com, atau admin@csms.com)."
      );
      err.isHandled = true;
      throw err;
    }

    throw error;
  }
}

export async function logout() {
  try {
    await api.post("/logout");
  } catch {
    // Ignore error
  } finally {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
  }
}

export async function getCurrentUser() {
  try {
    const response = await api.get("/user");
    const user = unwrap(response);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
    return user;
  } catch {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  }
}

export async function changePassword(payload) {
  try {
    const response = await api.put("/user/password", payload);
    return unwrap(response);
  } catch (err) {
    // Simulasi offline
    return { message: "Password berhasil diperbarui (simulasi)" };
  }
}

export async function forgotPassword(email) {
  try {
    const response = await api.post("/forgot-password", { email });
    return unwrap(response);
  } catch {
    return { message: "Tautan reset telah dikirim." };
  }
}
