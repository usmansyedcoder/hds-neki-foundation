import { useState } from "react";
import { useForm } from "react-hook-form";
import API from "../api/axios";
import { toast } from "react-toastify";
import { Heart, Landmark, ShieldCheck } from "lucide-react";

export default function Donate() {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      await API.post("/donations", data);
      toast.success("Thank you! Your donation pledge has been recorded.");
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue mb-4">
          Support Our Mission
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Your contribution supports free education, food assistance, and
          emergency relief for vulnerable families in Khyber Pakhtunkhwa.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Bank Details Card */}
        <div className="bg-gradient-to-br from-brand-blue to-blue-900 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-white/20 rounded-xl">
              <Landmark size={28} />
            </div>
            <h3 className="text-xl font-bold">Bank & Wallet Details</h3>
          </div>

          <div className="space-y-4 bg-white/10 p-5 rounded-xl border border-white/20">
            <div>
              <p className="text-sm text-blue-200 mb-1">JazzCash / EasyPaisa</p>
              <p className="text-xl font-mono font-bold tracking-wider">
                0311-9003301
              </p>
            </div>
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm text-blue-200 mb-1">Account Title</p>
              <p className="font-semibold">HDS Neki Foundation</p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 text-sm text-blue-100 bg-blue-950/50 p-4 rounded-lg">
            <ShieldCheck size={20} className="shrink-0 text-brand-green" />
            <p>
              After sending your donation, please fill out the form and provide
              your Transaction ID so we can verify and record it.
            </p>
          </div>
        </div>

        {/* Donation Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 space-y-4"
        >
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Heart className="text-red-500" size={20} /> Donation Pledge Form
          </h3>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              className="input"
              placeholder="Enter your full name"
              {...register("donorName", { required: true })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                className="input"
                placeholder="you@example.com"
                type="email"
                {...register("email", { required: true })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                className="input"
                placeholder="0300-1234567"
                {...register("phone", { required: true })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Amount (PKR) <span className="text-red-500">*</span>
              </label>
              <input
                className="input"
                placeholder="e.g. 5000"
                type="number"
                {...register("amount", { required: true })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Payment Method <span className="text-red-500">*</span>
              </label>
              <select
                className="input"
                {...register("paymentMethod", { required: true })}
              >
                <option value="JazzCash">JazzCash</option>
                <option value="EasyPaisa">EasyPaisa</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Transaction ID (TID)
            </label>
            <input
              className="input"
              placeholder="e.g. 1234567890"
              {...register("transactionId")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Message (Optional)
            </label>
            <textarea
              className="input"
              rows="3"
              placeholder="Any specific instructions or notes..."
              {...register("message")}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full mt-2"
          >
            {loading ? "Processing..." : "Submit Donation Pledge"}
          </button>
        </form>
      </div>
    </div>
  );
}
