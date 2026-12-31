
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
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
      <div className="w-full max-w-2xl mx-auto my-auto rounded-xl bg-white p-6 text-gray-900 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Edit Team Member</h2>

          <button
            type="button"
            onClick={handleClose}
            disabled={updateMember.isPending}
            className="text-gray-500 transition hover:text-red-600 disabled:opacity-50"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block font-medium">Full Name</label>

            <input
              {...register("name")}
              type="text"
              placeholder="Enter member name"
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-900"
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block font-medium">Role</label>

            <input
              {...register("role")}
              type="text"
              placeholder="e.g. Frontend Developer"
              className="w-full rounded-lg border border-gray-300 p-3 text-gray-900"
            />

            {errors.role && (
              <p className="mt-1 text-sm text-red-500">
                {errors.role.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block font-medium">Profile Image</label>

            <div className="mb-4 flex justify-center">
              <img
                src={preview || member.image || ""}
                alt={member.name}
                className={`h-24 w-24 rounded-full border-2 border-gray-200 object-cover ${
                  !preview && !member.image ? "hidden" : ""
                }`}
              />

              {!preview && !member.image && (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-purple-100 text-3xl font-bold text-purple-700">
                  {member.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <label
              htmlFor="edit-member-image"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 transition hover:border-purple-400 hover:bg-purple-50/40"
            >
              <ImagePlus size={28} className="text-gray-500" />

              <span className="text-sm font-medium text-gray-700">
                Choose a replacement image
              </span>

              <span className="text-xs text-gray-500">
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
              <p className="mt-2 text-sm text-green-600">
                Selected: {selectedFile.name}
              </p>
            )}

            {fileError && (
              <p className="mt-1 text-sm text-red-500">{fileError}</p>
            )}
          </div>

          {submitError && (
            <p className="text-sm text-red-500">{submitError}</p>
          )}

          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="submit"
              disabled={updateMember.isPending}
              className="flex items-center gap-2 rounded-lg bg-main px-6 py-3 text-white hover:bg-navigation disabled:opacity-50"
            >
              <Upload size={17} />
              {updateMember.isPending ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={handleClose}
              disabled={updateMember.isPending}
              className="rounded-lg bg-gray-200 px-6 py-3 text-gray-900 hover:bg-gray-300 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditMemberModal;
