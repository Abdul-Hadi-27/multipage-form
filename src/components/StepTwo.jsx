import { useForm } from "react-hook-form";

const StepTwo = ({ formData, setFormData, nextStep, prevStep }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: formData.email,
      phone: formData.phone,
    },
  });

  const onSubmit = (data) => {
    setFormData({ ...formData, ...data });
    nextStep();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="px-4 flex flex-col items-center gap-y-2"
    >
      <h2 className="text-2xl text-sky-700 mt-4">Step 2: Contact Info</h2>

      <input className="w-[50%] mt-2 border outline-blue-400 rounded  outline-1 py-2 px-4"
        placeholder="Email  e.g., John@doe.com"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email",
          },
        })}
      />
      {errors.email && <small className="text-red-500">{errors.email.message}</small>}

      <input className="w-[50%] mt-4 border  outline-blue-400 rounded  outline-1 py-2 px-4"
        placeholder="Phone +91 9876543210"
        type="number"
        {...register("phone", {
          required: "Phone no required",
          minLength: {
            value: 10,
            message: "Min 10 digits",
            
          },
        })}
      />
      {errors.phone && <small className="text-red-500">{errors.phone.message}</small>}

      <div className="mt-20 flex gap-4 justify-evenly w-[80%]">
        <button className="px-8 py-2 border-green-500 border rounded hover:bg-green-500 hover:text-white font-thin tracking-wider"
         type="button" onClick={prevStep}>
          <i className="ri-arrow-left-line mr-2"></i>Prev
        </button>
        <button  className="bg-blue-500 text-white px-8 py-2 rounded tracking-wider"
        type="submit">Next<i className="ri-arrow-right-line ml-2"></i></button>
      </div>
    </form>
  );
};

export default StepTwo;
