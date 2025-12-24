import { useForm } from "react-hook-form";

const StepThree = ({ formData, setFormData, nextStep, prevStep }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      job: formData.job,
      years: formData.years,
    },
  });

  const onSubmit = (data) => {
    setFormData({ ...formData, ...data });
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center justify-center gap-2">
         <h2 className="text-2xl text-sky-700 mt-4 mb-2">Step 2: Employment Info</h2>
      <input className="w-90  py-2 mb-2 text-center  outline-blue-500 border border-green-400 " 
        placeholder="Job detail e.g., Software Engineer"
        {...register("job", { required: "Job is required" })}
      />
      {errors.job && <small className="text-red-500">{errors.job.message}</small>}

      <input className="w-90  py-2 mb-2  text-center  outline-blue-500 border border-green-400 " 
        type="number"   
        placeholder="Years"
        {...register("years", {
          required: "Experience required",
          min: { value: 0, message: "Invalid value" },
        })}
      />
      {errors.years && <small className="text-red-500 ">{errors.years.message}</small>}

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

export default StepThree;
