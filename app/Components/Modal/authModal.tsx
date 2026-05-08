import React from "react";
import { useState } from "react";
export default function Modal(){
const [showModal, setshowModal] = useState(false);
const [isLogin, setIsLogin] = useState(true);

    return (
      <>
        {showModal && (
          <div
            className="fixed inset-0 w-full h-screen z-50 flex items-center justify-center
           bg-black/80 backdrop-blur-sm"
          >
            <div className="relative bg-[#20333C] border border-white/10 rounded-3xl p-10 w-[450px] md:w-[500px] shadow-2xl animate-fadeIn">
              {/* Close modal */}
              <button
                className="absolute top-5 right-5 text-4xl cursor-pointer text-white hover:text-(--prim) transition-all"
                onClick={() => setshowModal(false)}
              >
                X
              </button>
              {/* Title */}
              <h2 className="text-3xl font-semibold mb-8 text-white ">
                {isLogin ? "Login to your account." : "Register your Account"}
              </h2>
            </div>
          </div>
        )}
      </>
    );
}