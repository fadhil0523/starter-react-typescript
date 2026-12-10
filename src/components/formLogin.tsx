import { useForm } from "react-hook-form";

function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <form
      className="flex flex-col justify-center items-center ml-70 mt-[20vh] bg-gray-200 w-150 h-150 gap-3"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col">
        <label>Nama Lengkap</label>
        <input
         className="bg-white rounded border border-black"
          type="text"
          {...register("username", {
            required: "wajib di isi",
            minLength: {
              value: 3,
              message: "minimal 3 huruf",
            },
          })}
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label>NIS</label>
        <input
        className="bg-white rounded border border-black"
          type="number"
          {...register("NIS", {
            required: "wajib di isi",
            minLength: {
              value: 5,
              message: "minimal 5 huruf",
            },
          })}
        />
        {errors.NIS && (
          <p className="text-red-500 text-sm">{errors.NIS.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label>Umur</label>
        <input
        className="bg-white rounded border border-black"
          type="number"
          {...register("Umur", {
            required: "wajib di isi",
            minLength: {
              value: 5,
              message: "minimal 5 huruf",
            },
            valueAsNumber: true,
            min: {
              value: 15,
              message: "Umur minimal 15 tahun",
            },
            max: {
              value: 25,
              message: "Maksimal umur 25 tahun",
            },
          })}
        />
        {errors.Umur && (
          <p className="text-red-500 text-sm">{errors.Umur.message}</p>
        )}
      </div>

        <div className="">
          <div className="">
          <label htmlFor="">Jenis Kelamin</label>
            <input
            {...register('gender', {
              required:'wajib di isi'
            })}
              type="radio" />Laki-Laki
            <input
            {...register('gender', {
              required:'wajib di isi'
            })}
              type="radio" />Perempuan
          </div>
        {errors.gender && (
          <p className="text-red-500 text-sm">{errors.gender.message}</p>
        )}
        </div>

        <div>
        <label htmlFor="">Bidang Sertifikasi</label>
        <select 
        className="bg-white rounded ml-3"
          {...register('bidang',{
            required:'wajib pilih satu'
          })}>
            <option value="">Pilih Bidang Ujian</option>
            <option value="Frontend">Frontend Web Engineering</option>
            <option value="Backend">Backend API Engineering</option>
            <option value="ui/ux">UI/UX Product Design</option>
        </select>
        {errors.bidang && (
          <p className="text-red-500 text-sm">{errors.bidang.message}</p>
        )}
        </div>

        <div>
          <label htmlFor="">Tools yang Dikuasai</label>
          <input
          {...register('tools',{
            required:'wajib pilih minimal 1'
          })}
            value='vscode' type="checkbox" />VS code
          <input
          {...register('tools',{
            required:'wajib pilih minimal 1'
          })}
            value='figma' type="checkbox" />Figma
          <input
          {...register('tools',{
            required:'wajib pilih minimal 1'
          })}
            value='git' type="checkbox" />Git/Github
          <input
          {...register('tools',{
            required:'wajib pilih minimal 1'
          })}
            value='postman' type="checkbox" />Postman

        {errors.tools && (
          <p className="text-red-500 text-sm">{errors.tools.message}</p>
        )}  
        </div>

        <div>
          <input
          {...register('syarat', {
            required:'wajib setuju'
          })}
            type="checkbox" /> Saya menyetujui  tata tertib ujian sertifikasi IT
        </div>

        {errors.syarat && (
          <p className="text-red-500 text-sm">{errors.syarat.message}</p>
        )}
      <button type="submit" className="bg-blue-500 rounded px-10 py-2 text-white">Kirim</button>
    </form>
  );
}

export default LoginForm;
