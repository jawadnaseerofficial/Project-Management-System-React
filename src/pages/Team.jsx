
import Navbar from "../components/Navbar";
import { useMembers } from "../hooks/team/useMembers";

function Team() {
  const { data: members, isLoading, isError, error } = useMembers();

  return (
    <section className="bg-main min-h-screen w-screen">
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold text-white mb-6">
          Team Members
        </h1>

        {isLoading && <p className="text-white">Loading members...</p>}

        {isError && (
          <p className="text-red-500">
            {error.message}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members?.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-xl p-5 flex items-center gap-4"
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
                <h2 className="font-semibold text-lg">
                  {member.name}
                </h2>

                <p className="text-gray-500">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
