import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import HomeCustosmer from "./Home/HomeCustomer";
import LoginPage from "./UserManagement/LoginPage";
import Profile from "./UserManagement/Profile";
import ListCar from "./Vehicle/ListCar";
import CarDetail from "./CarDetail/CarDetail";
import RegisterPage from "./UserManagement/RegisterPage";
import EmailVeficationPage from "./UserManagement/EmailVeficationPage";
import ChangePassword from "./UserManagement/ChangePassword";
import ListBooking from "./BookingManagement/ListBooking";
import ScrollToTop from "./ScrollTop";
import ForgotPassword from "./UserManagement/ForgotPassword";
import UpdateNewPass from "./UserManagement/UpdateNewPass";
import HomeOwner from "./Home/HomeOwner";
import BookingProcess from "./BookingManagement/BookingProcess";
import VNPayReturn from "./Payment/VNPayReturn";
import MomoReturn from "./Payment/MomoReturn";
import Recharge from "./Payment/Recharge";
import VNPayReturnWallet from "./Payment/VNPayReturnWallet";
import HomeAdmin from "./Home/HomeAdmin";
import ListBookingOwner from "./BookingOwnerManagement/ListBookingOwner";
import ListUser from "./AdminManagement/ListUser";
import { AddCarForm } from "./CarManagement/AddCarForm";
import { CarFormProvider } from "./contexts/CarFormContext";
import ListCarOwner from "./CarOwner/ListCarOwner";
import MomoReturnWallet from "./Payment/MomoReturnWallet";
import WalletReturn from "./Payment/WalletReturn";
import { TabEditCar } from "./CarManagement/TabEditCar";
import AuthProvider from "./contexts/AuthProvider";
import PrivateRoute from "./authentication/PrivateRoute";
import RequireAuth from "./authentication/RequireAuth";
import AuthorizationPage from "./authentication/AuthorizationPage";
import { UserRole } from "./utils/EnumCode";
import VerificationCode from "./UserManagement/VerificationCode";
import PageNotFound from "./authentication/PageNotFound";

function App() {
  return (
    <CarFormProvider>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
        />
        <AuthProvider>
          <ScrollToTop />
          <Routes>
            {/* public routes */}
            <Route path="*" element={<PageNotFound />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/verify-account" element={<EmailVeficationPage />} />

            <Route path="/" element={<Navigate to="/homeCustomer" replace />} />
            <Route path="/homeCustomer" element={<HomeCustosmer />} />
            <Route path="/vehicles" element={<ListCar />} />
            <Route path="/vehicles/carDetail/:carId" element={<CarDetail />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/upadatenewpass" element={<UpdateNewPass />} />
            <Route path="/bookingProcess" element={<BookingProcess />} />
            <Route path="/payment/vnpay-return" element={<VNPayReturn />} />
            <Route path="/payment/momo-return" element={<MomoReturn />} />
            <Route path="/unauthorized" element={<AuthorizationPage />} />
            <Route path="/verify-reset-code" element={<VerificationCode />} />

            <Route element={<PrivateRoute />}>
              {/* owner authorize */}
              <Route element={<RequireAuth allowedRoles={[UserRole.OWNER]} />}>
                <Route path="/homeCarOwner/:id" element={<HomeOwner />} />
                <Route path="/owner/bookings/:id" element={<ListBookingOwner />} />
                <Route path="/owner/car/:id" element={<ListCarOwner />} />
                <Route path="/addCar" element={<AddCarForm />} />
                <Route path="/editCar" element={<TabEditCar />} />
              </Route>

              {/* admin */}
              <Route element={<RequireAuth allowedRoles={[UserRole.ADMIN]} />}>
                <Route path="/homeAdmin/:id" element={<HomeAdmin />} />
                <Route path="/admin/users/:id" element={<ListUser />} />
              </Route>

              {/* customer */}
              <Route element={<RequireAuth allowedRoles={[UserRole.CUSTOMER]} />}>
                <Route path="/homeCustomer/:id" element={<HomeCustosmer />} />
                <Route path="/bookings/:id" element={<ListBooking />} />
                <Route path="/bookings" element={<ListBooking />} />
              </Route>

              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/vehicles/:id" element={<ListCar />} />
              <Route path="/vehicles/:id/carDetail/:carId" element={<CarDetail />} />
              <Route path="/change-password/:id" element={<ChangePassword />} />
              <Route path="/recharge/:id" element={<Recharge />} />
              <Route
                path="/payment/vnpay-return-wallet"
                element={<VNPayReturnWallet />}
              />
              <Route
                path="/payment/momo-return-wallet"
                element={<MomoReturnWallet />}
              />
              <Route
                path="/payment/wallet"
                element={<WalletReturn />}
              />
            </Route>
          </Routes>
        </AuthProvider>
      </Router >
    </CarFormProvider >
  );
}

export default App;
