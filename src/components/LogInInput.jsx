export default function LogInInput() {
  return (
    <div className="flex h-full w-[90%] justify-center max-w-[400px]">
      <form className="flex flex-col mt-12 space-y-6 w-[70%]" action="">
        {/* Floating Label Input */}
        <div className="relative">
          <input
            id="floating_outline"
            type="text"
            placeholder=" "
            className="pl-2 peer block w-full appearance-none border-b-1 border-one/90 bg-transparent px-0 py-2 text-white focus:border-two focus:outline-none focus:ring-0"
          />
          <label
            htmlFor="floating_outline"
            className="pl-2 absolute left-0 top-2.5 text-gray-400 text-sm duration-300 transform -translate-y-6 scale-75 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-8 peer-focus:scale-75 peer-focus:text-two"
          >
            Username
          </label>
        </div>

        {/* Passwort Input */}
        <div className="relative">
          <input
            type="password"
            name="passwort"
            id="passwort"
            placeholder=" "
            className="pl-2 peer block w-full appearance-none border-b-1 border-one/90 bg-transparent px-0 py-2 text-white focus:border-two focus:outline-none focus:ring-0"
          />
          <label
            htmlFor="passwort"
            className="pl-2 absolute left-0 top-2.5 text-gray-400 text-sm duration-300 transform -translate-y-6 scale-75 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-8 peer-focus:scale-75 peer-focus:text-two"
          >
            Passwort
          </label>
        </div>

        <button type="submit" className="btn">
          Anmelden
        </button>
        <p className="text-one mx-auto underline cursor-pointer">
          Registrieren
        </p>
      </form>
    </div>
  );
}
