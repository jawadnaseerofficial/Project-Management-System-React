import { useState } from "react";
import Navbar from "../components/Navbar";
import { useMembers } from "../hooks/team/useMembers";
import useDebounce from "../hooks/team/useDebounce";
import MemberSearch from "../components/team/MemberSearch";

function Team() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 1000);

  const {
    data: members,
    isLoading,
    isFetching,
    isError,
    error,
  } = useMembers(debouncedSearch);

  return (
    <section className="bg-main min-h-screen w-screen">
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold text-white mb-6">Team Members</h1>

        <div className="mb-10 flex justify-center">
          <MemberSearch onSearch={setSearch} />
        </div>

        {isLoading && <p className="text-white">Loading members...</p>}

        {isFetching && !isLoading && (
          <p className="text-blue-300 mb-4">Searching members...</p>
        )}

        {isError && <p className="text-red-500">{error.message}</p>}

        {!isLoading && !isError && members?.length === 0 && (
          <p className="text-white">No team members found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members?.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="bg-card rounded-xl p-5 flex items-center gap-4 cursor-pointer hover:shadow-xl hover:scale-[1.02] transition duration-200"
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold">
                  {member.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div>
                <h2 className="font-semibold text-white text-lg">
                  {member.name}
                </h2>

                <p className="text-gray-300">{member.role}</p>

                <p className="text-sm text-blue-300 mt-1">View Details</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedMember && (
        <div
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="bg-white w-full max-w-md rounded-2xl p-7 relative shadow-2xl"
          >
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-5 text-gray-500 hover:text-black text-2xl"
            >
              &times;
            </button>

            <div className="flex flex-col items-center text-center">
              {selectedMember.image ? (
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-24 h-24 rounded-full object-cover mb-4"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold mb-4">
                  {selectedMember.name.charAt(0).toUpperCase()}
                </div>
              )}

              <h2 className="text-2xl font-bold text-gray-800">
                {selectedMember.name}
              </h2>

              <p className="text-blue-600 font-medium mt-1">
                {selectedMember.role}
              </p>
            </div>

            <div className="border-t mt-6 pt-5 space-y-4">
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Member ID</span>
                <span className="font-semibold text-gray-800">
                  {selectedMember.id}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Joined</span>
                <span className="font-semibold text-gray-800">
                  {selectedMember.created_at
                    ? new Date(selectedMember.created_at).toLocaleDateString()
                    : "Not available"}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedMember(null)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-7 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Team;
