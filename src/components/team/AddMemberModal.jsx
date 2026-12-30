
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
    <div className="fixed inset-0 z-[80] bg-black/60 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white text-gray-900 rounded-xl shadow-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Add Team Member</h2>

          <button
            type="button"
            onClick={handleClose}
            className="text-gray-500 hover:text-red-600"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Full Name</label>

            <input
              {...register("name")}
              type="text"
              placeholder="Enter member name"
              className="w-full border rounded-lg p-3"
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Role</label>

            <input
              {...register("role")}
              type="text"
              placeholder="e.g. Frontend Developer"
              className="w-full border rounded-lg p-3"
            />

            {errors.role && (
              <p className="text-red-500 text-sm mt-1">
                {errors.role.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-2">
              Profile Image
            </label>

            <label
              htmlFor="member-image-file"
              className="border-2 border-dashed border-gray-300 rounded-lg p-5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-blue-500 transition"
            >
              <ImagePlus size={30} className="text-gray-500" />

              <span className="font-medium text-sm">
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
              <p className="text-sm text-green-600 mt-2">
                Selected: {selectedFile.name}
              </p>
            )}

            {fileError && (
              <p className="text-red-500 text-sm mt-2">
                {fileError}
              </p>
            )}

            {preview && (
              <div className="mt-4 flex flex-col items-center gap-2">
                <img
                  src={preview}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full object-cover border"
                />

                <span className="text-xs text-gray-500">
                  Image Preview
                </span>
              </div>
            )}
          </div>

          {submitError && (
            <p className="text-red-500 text-sm">
              {submitError}
            </p>
          )}

          <div className="flex gap-3 pt-3">
            <button
              type="submit"
              disabled={isUploading || createMember.isPending}
              className="bg-card hover:bg-main text-white px-6 py-3 rounded-lg disabled:opacity-50 flex items-center gap-2"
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
              className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMemberModal;
