import { useForm } from "react-hook-form";

const StepOne = ({ formData, setFormData, nextStep }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: formData.name,
    },
  });

  const onSubmit = (data) => {
    setFormData({ ...formData, ...data });
    nextStep();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="px-4 flex items-center justify-center gap-y-2 flex-col"
    >
      <h2 className="text-2xl text-sky-700 mt-4">Step 1: Basic Info</h2>

      <input
        className="h-10 w-100 border rounded text-center"
        placeholder="e.g., John Doe"
        {...register("name", { required: "Name is required" })}
      />

      {errors.name && (
        <small className="text-red-500">{errors.name.message}</small>
      )}

      <div className="mt-20">
        <button
          type="submit"
          className="bg-blue-500 px-4 py-2 rounded text-white"
        >
          Next <i className="ri-arrow-right-line ml-2"></i>
        </button>
      </div>
    </form>
  );
};

export default StepOne;
