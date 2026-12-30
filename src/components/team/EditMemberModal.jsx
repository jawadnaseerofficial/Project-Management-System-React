import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Upload, ImagePlus } from "lucide-react";
import { useUpdateMember } from "../../hooks/team/useUpdateMember";
import { uploadMemberImage } from "../../services/MemberServices";

const memberSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  role: z.string().trim().min(2, "Role is required"),
});

function EditMemberModal({ member, onClose }) {
  const updateMember = useUpdateMember();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [fileError, setFileError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(memberSchema),
    defaultValues: {
      name: member?.name || "",
      role: member?.role || "",
    },
  });

  useEffect(() => {
    if (member) {
      reset({
        name: member.name || "",
        role: member.role || "",
      });

      setSelectedFile(null);
      setFileError("");
      setSubmitError("");
      setPreview("");
    }
  }, [member, reset]);

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setFileError("");
    setSubmitError("");

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setFileError("Please select a valid image.");
      setSelectedFile(null);
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFileError("Image size must be less than 5 MB.");
      setSelectedFile(null);
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const onSubmit = async (values) => {
    setSubmitError("");

    try {
      let imageUrl = member.image || null;

      if (selectedFile) {
        imageUrl = await uploadMemberImage(selectedFile);
      }

      await updateMember.mutateAsync({
        memberId: member.id,
        memberData: {
          name: values.name,
          role: values.role,
          image: imageUrl,
        },
      });

      onClose();
    } catch (error) {
      console.error("Member update failed:", error);

      setSubmitError(
        error.response?.data?.message ||
        error.response?.data?.details ||
        error.message ||
        "Unable to update team member."
      );
    }
  };

  const handleClose = () => {
    if (updateMember.isPending) return;

    reset();
    setSelectedFile(null);
    setFileError("");
    setSubmitError("");
    onClose();
  };

  if (!member) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-black/60 flex items-center justify-center p-4">
      <div className="bg-main text-white w-full max-w-lg rounded-xl border border-gray-600 shadow-xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edit Team Member</h2>

          <button
            type="button"
            onClick={handleClose}
            disabled={updateMember.isPending}
            className="text-gray-300 hover:text-red-400"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">
              Full Name
            </label>

            <input
              {...register("name")}
              type="text"
              placeholder="Enter member name"
              className="w-full bg-card border border-gray-600 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />

            {errors.name && (
              <p className="text-red-400 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-2">
              Role
            </label>

            <input
              {...register("role")}
              type="text"
              placeholder="e.g. Frontend Developer"
              className="w-full bg-card border border-gray-600 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />

            {errors.role && (
              <p className="text-red-400 text-sm mt-1">
                {errors.role.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-2">
              Profile Image
            </label>

            <div className="flex justify-center mb-4">
              <img
                src={preview || member.image || ""}
                alt={member.name}
                className={`w-24 h-24 rounded-full object-cover border-2 border-gray-600 ${
                  !preview && !member.image ? "hidden" : ""
                }`}
              />

              {!preview && !member.image && (
                <div className="w-24 h-24 rounded-full bg-gray-300 text-gray-800 flex items-center justify-center text-3xl font-bold">
                  {member.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <label
              htmlFor="edit-member-image"
              className="border-2 border-dashed border-gray-500 rounded-lg p-5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-blue-500 transition"
            >
              <ImagePlus size={28} className="text-gray-300" />

              <span className="font-medium text-sm">
                Choose a replacement image
              </span>

              <span className="text-xs text-gray-400">
                Maximum file size: 5 MB
              </span>

              <input
                id="edit-member-image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <p className="text-green-400 text-sm mt-2">
                Selected: {selectedFile.name}
              </p>
            )}

            {fileError && (
              <p className="text-red-400 text-sm mt-2">
                {fileError}
              </p>
            )}
          </div>

          {submitError && (
            <p className="text-red-400 text-sm">
              {submitError}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={updateMember.isPending}
              className="px-5 py-3 rounded-lg bg-gray-600 hover:bg-gray-700 text-sm disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={updateMember.isPending}
              className="px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-sm disabled:opacity-50 flex items-center gap-2"
            >
              <Upload size={17} />
              {updateMember.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditMemberModal;
