import { User, Mail, Edit2, Camera, Settings, LogOut, Shield, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Profile = () => {
  const [isHovering, setIsHovering] = useState<string | null>(null);

  const user = {
    name: "Aditya Mishra",
    email: "aditya@example.com",
    avatar: "AM",
    joinedDate: "January 2024",
    membershipLevel: "Premium",
  };

  const stats = [
    { label: "Posts", value: "42", color: "from-blue-500 to-blue-600" },
    { label: "Followers", value: "1.2K", color: "from-purple-500 to-purple-600" },
    { label: "Following", value: "328", color: "from-pink-500 to-pink-600" },
  ];

  const menuItems = [
    { icon: Edit2, label: "Edit Profile", color: "text-blue-500" },
    { icon: Settings, label: "Settings", color: "text-gray-600" },
    { icon: Shield, label: "Privacy", color: "text-green-500" },
    { icon: Bell, label: "Notifications", color: "text-yellow-500" },
    { icon: LogOut, label: "Logout", color: "text-red-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 px-4 py-12">
      {/* Animated background orbs */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-60"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-60"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
        >
          {/* Header with gradient background */}
          <motion.div
            className="relative h-32 bg-gradient-to-r from-[#0AA5FF] to-[#008EE0] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />
          </motion.div>

          {/* Avatar Section */}
          <div className="px-8 pb-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative -mt-16 flex items-end gap-6"
            >
              <motion.div
                className="relative group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#0AA5FF] to-[#008EE0] flex items-center justify-center text-white text-4xl font-bold shadow-2xl border-4 border-white">
                  {user.avatar}
                </div>
                <motion.div
                  className="absolute inset-0 bg-black/50 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ opacity: 1 }}
                >
                  <Camera className="w-8 h-8 text-white" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-white shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                />
              </motion.div>

              <div className="flex-1 mb-4">
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl font-bold text-gray-900 mb-1"
                >
                  {user.name}
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <span className="px-3 py-1 bg-gradient-to-r from-[#0AA5FF] to-[#008EE0] text-white text-xs font-semibold rounded-full">
                    {user.membershipLevel}
                  </span>
                  <span className="text-sm text-gray-600">
                    Joined {user.joinedDate}
                  </span>
                </motion.div>
              </div>

              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="mb-4 px-6 py-2.5 bg-gradient-to-r from-[#0AA5FF] to-[#008EE0] text-white font-semibold rounded-xl shadow-lg shadow-[#0AA5FF]/30 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </motion.button>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-4 mt-8 mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 cursor-pointer group"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                  />
                  <p className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Information Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="space-y-4 mb-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Personal Information
              </h2>

              <motion.div
                className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 cursor-pointer"
                whileHover={{ scale: 1.02, x: 5 }}
                onHoverStart={() => setIsHovering("name")}
                onHoverEnd={() => setIsHovering(null)}
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-[#0AA5FF] to-[#008EE0] rounded-xl flex items-center justify-center shadow-lg"
                  transition={{ duration: 0.6 }}
                >
                  <User className="w-6 h-6 text-white" />
                </motion.div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-medium mb-0.5">
                    Full Name
                  </p>
                  <p className="text-lg font-bold text-gray-900">{user.name}</p>
                </div>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{
                    opacity: isHovering === "name" ? 1 : 0,
                    x: isHovering === "name" ? 0 : -10,
                  }}
                >
                  <Edit2 className="w-5 h-5 text-[#0AA5FF]" />
                </motion.div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 cursor-pointer"
                whileHover={{ scale: 1.02, x: 5 }}
                onHoverStart={() => setIsHovering("email")}
                onHoverEnd={() => setIsHovering(null)}
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg"
                  transition={{ duration: 0.6 }}
                >
                  <Mail className="w-6 h-6 text-white" />
                </motion.div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-medium mb-0.5">
                    Email Address
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    {user.email}
                  </p>
                </div>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{
                    opacity: isHovering === "email" ? 1 : 0,
                    x: isHovering === "email" ? 0 : -10,
                  }}
                >
                  <Edit2 className="w-5 h-5 text-purple-500" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Quick Actions Menu */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Quick Actions
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.1 + index * 0.05 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border-2 border-gray-100 hover:border-[#0AA5FF]/30 hover:shadow-md transition-all group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon
                      className={`w-5 h-5 ${item.color} group-hover:scale-110 transition-transform`}
                    />
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;