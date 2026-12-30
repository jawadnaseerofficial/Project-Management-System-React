
function AddMemberButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-card hover:bg-navigation cursor-pointer text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
    >
      Add Team Member
    </button>
  );
}

export default AddMemberButton;
