import { useFormContext } from 'react-hook-form';
import { Input } from '../ui/Input';
import { motion } from 'motion/react';

export const PersonalInfoForm = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input 
          label="Full Name" 
          name="personalInfo.fullName" 
          placeholder="JULIAN VANCE" 
        />
        <Input 
          label="Job Title" 
          name="personalInfo.jobTitle" 
          placeholder="Senior Software Engineer" 
        />
        <Input 
          label="Email Address" 
          type="email"
          name="personalInfo.email" 
          placeholder="julian.vance@example.com" 
        />
        <Input 
          label="Phone Number" 
          name="personalInfo.phone" 
          placeholder="(555) 012-3456" 
        />
        <Input 
          label="Location" 
          name="personalInfo.location" 
          placeholder="San Francisco, CA" 
        />
        <Input 
          label="Website / Link" 
          name="personalInfo.website" 
          placeholder="linkedin.com/in/vance" 
        />
      </div>
    </motion.div>
  );
};
