import { useDispatch } from "react-redux";
import { setLoggedInAdmin } from "../store/slices/authSlice";
import { useState, useEffect } from "react";
import axios from "axios";

const useAdmin = () => {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/admin/profile", {
          withCredentials: true,
        });
        console.log(res.data);
        if (res.data.success) {
          dispatch(
            setLoggedInAdmin({
              admin: res.data.admin,
              token: res.data.token,
            })
          );
        } else {
          console.log("Yetkisiz veya token süresi dolmuş");
        }
      } catch (err) {
        console.error("Admin bilgisi alınamadı:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmin();
  }, [dispatch]);

  return { loading };
};

export default useAdmin;
