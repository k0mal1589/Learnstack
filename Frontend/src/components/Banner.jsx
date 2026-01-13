
import banner from "../../public/Banner.png";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import { useState} from "react";
import toast, { Toaster } from "react-hot-toast";


function Banner() {
  const [authUser] = useAuth(); // logged-in user
  const [isSubscribed, setIsSubscribed] = useState(false);
  console.log("Logged-in user:", authUser);

  

const handleSubscribe = async () => {
  const mail = authUser?.email;

  if (!mail) {
    toast.error("You must be logged in to subscribe");
    return;
  }

  if (isSubscribed) {
    toast.success("You are already subscribed");
    return;
  }

  try {
    const res = await axios.post("http://localhost:4001/subscribe", { mail });

    toast.success(res.data.message || "Subscribed successfully 🎉");
    setIsSubscribed(true);
  } catch (err) {
    console.error("Subscribe error:", err.response?.data || err);

    toast.error(
      err.response?.data?.message || "Subscription failed"
    );
  }
};


  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
      <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-36">
        <div className="space-y-8">
          <h1 className="text-2xl md:text-4xl font-bold">
            Knowledge at your <span className="text-pink-500">fingertips.</span>
          </h1>
          <p className="text-sm md:text-xl">
            This project brings all essential computer science e-books to one place.
            No more searching here and there—just click, read, and learn for free.
          </p>
          <p className="text-sm mt-2">
          Get  <span className="text-pink-500">notified </span>whenever a new book is added.
         
          </p>
        </div>
        <button
  className={`btn mt-6 ${
    isSubscribed ? "btn-success cursor-not-allowed" : "btn-secondary"
  }`}
  onClick={handleSubscribe}
  disabled={!authUser || isSubscribed}
>
  {isSubscribed ? "Subscribed ✓" : "Subscribe"}
</button>
       

      </div>
      <div className="order-1 w-full mt-20 md:w-1/2">
        <img src={banner} className="md:w-[550px] md:h-[460px] md:ml-12" alt="Banner" />
      </div>
    </div>
  );
}

export default Banner;
