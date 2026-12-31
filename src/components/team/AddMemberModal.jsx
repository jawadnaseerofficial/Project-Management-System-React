
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Upload, ImagePlus } from "lucide-react";
import { useCreateMember } from "../../hooks/team/useCreateMember";
import { uploadMemberImage } from "../../services/MemberServices";

const memberSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  role: z.string().trim().min(2, "Role is required"),
});

function AddMemberModal({ isOpen, onClose }) {
  const createMember = useCreateMember();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [fileError, setFileError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(memberSchema),
    defaultValues: {
      name: "",
      role: "",
    },
  });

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
    setIsUploading(true);

    try {
      let imageUrl = null;

      if (selectedFile) {
        imageUrl = await uploadMemberImage(selectedFile);
      }

      await createMember.mutateAsync({
        name: values.name,
        role: values.role,
        image: imageUrl,
      });

      reset();
      setSelectedFile(null);
      setFileError("");
      setSubmitError("");

      const fileInput = document.getElementById("member-image-file");

      if (fileInput) {
        fileInput.value = "";
      }

      onClose();
    } catch (error) {
      console.error("Member creation failed:", error);

      setSubmitError(
        error.response?.data?.message ||
          error.response?.data?.hint ||
          error.message ||
          "Failed to add team member."
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
    reset();
    setSelectedFile(null);
    setFileError("");
    setSubmitError("");

    const fileInput = document.getElementById("member-image-file");

    if (fileInput) {
      fileInput.value = "";
    }

    onClose();
  };

  const handleReset = () => {
    reset();
    setSelectedFile(null);
    setFileError("");
    setSubmitError("");

    const fileInput = document.getElementById("member-image-file");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
      <div className="w-full max-w-2xl mx-auto my-auto rounded-xl bg-white p-6 text-gray-900 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Add Team Member</h2>

          <button
            type="button"
            onClick={handleClose}
            className="text-gray-500 transition hover:text-red-600"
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

            <label
              htmlFor="member-image-file"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 transition hover:border-purple-400 hover:bg-purple-50/40"
            >
              <ImagePlus size={28} className="text-gray-500" />

              <span className="text-sm font-medium text-gray-700">
                Choose an image from your device
              </span>

              <span className="text-xs text-gray-500">
                Maximum file size: 5 MB
              </span>

              <input
                id="member-image-file"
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

            {preview && (
              <div className="mt-4 flex flex-col items-center gap-2">
                <img
                  src={preview}
                  alt="Profile preview"
                  className="h-24 w-24 rounded-full border border-gray-200 object-cover"
                />

                <span className="text-xs text-gray-500">Image Preview</span>
              </div>
            )}
          </div>

          {submitError && (
            <p className="text-sm text-red-500">{submitError}</p>
          )}

          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="submit"
              disabled={isUploading || createMember.isPending}
              className="flex items-center gap-2 rounded-lg bg-main px-6 py-3 text-white hover:bg-navigation disabled:opacity-50"
            >
              <Upload size={17} />
              {isUploading
                ? "Uploading..."
                : createMember.isPending
                  ? "Adding..."
                  : "Add Member"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg bg-gray-200 px-6 py-3 text-gray-900 hover:bg-gray-300"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-gray-900 hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMemberModal;
