import { USERS } from '../../lib/users';
import { motion } from 'framer-motion';

interface UserFilterProps {
  selectedUserId: string | null; // null means "all users"
  onUserChange: (userId: string | null) => void;
}

export function UserFilter({ selectedUserId, onUserChange }: UserFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* All users button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onUserChange(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
          selectedUserId === null
            ? 'bg-primary-600 text-white shadow-md'
            : 'bg-white/80 text-primary-700 border border-primary-200 hover:bg-primary-50'
        }`}
      >
        Alle
      </motion.button>

      {/* Individual user buttons */}
      {USERS.map((user) => (
        <motion.button
          key={user.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onUserChange(user.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
            selectedUserId === user.id
              ? 'text-white shadow-md'
              : 'bg-white/80 text-primary-700 border border-primary-200 hover:bg-primary-50'
          }`}
          style={{
            backgroundColor: selectedUserId === user.id ? user.color : undefined,
            borderColor: selectedUserId === user.id ? user.color : undefined,
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: selectedUserId === user.id ? 'white' : user.color }}
          />
          {user.name}
        </motion.button>
      ))}
    </div>
  );
}

