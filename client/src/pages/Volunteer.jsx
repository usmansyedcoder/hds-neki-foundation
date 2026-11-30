import { useForm } from "react-hook-form";
import API from "../api/axios";
import { toast } from "react-toastify";

export default function Volunteer() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      await API.post("/volunteers", data);
      toast.success("Thank you for volunteering!");
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold text-brand-blue mb-2">
        Become a Volunteer
      </h1>
      <p className="text-slate-600 mb-8">
        Join our team and help us serve communities across Peshawar.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            className="input"
            placeholder="Enter your full name"
            {...register("name", { required: true })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            className="input"
            placeholder="Enter your email"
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
            placeholder="e.g. 0300-1234567"
            {...register("phone", { required: true })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            City
          </label>
          <input
            className="input"
            placeholder="Enter your city"
            defaultValue="Peshawar"
            {...register("city")}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Skills / Interests
          </label>
          <input
            className="input"
            placeholder="e.g. Teaching, Medical, Logistics"
            {...register("skills")}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Availability
          </label>
          <select className="input" {...register("availability")}>
            <option value="Weekends">Weekends</option>
            <option value="Weekdays">Weekdays</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Message (Optional)
          </label>
          <textarea
            className="input"
            rows="3"
            placeholder="Tell us a bit about yourself or why you want to join..."
            {...register("message")}
          />
        </div>

        <button className="btn-primary w-full mt-2">Submit Application</button>
      </form>
    </div>
  );
}
