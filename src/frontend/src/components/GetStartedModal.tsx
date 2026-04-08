import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { useGetStartedModal } from "../contexts/GetStartedModalContext";

interface FormData {
  fullName: string;
  email: string;
  company: string;
  role: string;
  message: string;
}

export function GetStartedModal() {
  const { isOpen, close } = useGetStartedModal();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleClose() {
    close();
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        company: "",
        role: "",
        message: "",
      });
    }, 300);
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px] bg-[#0B0F14] border border-white/10 text-[#F7F7FB] p-0 overflow-hidden">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="w-16 h-16 rounded-full ba-gradient flex items-center justify-center mb-5">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">You're on the list.</h3>
            <p className="text-[#A1A1AA] mb-8 leading-relaxed">
              Thanks for reaching out. A member of our team will be in touch
              within one business day to walk you through the platform.
            </p>
            <Button
              onClick={handleClose}
              className="ba-gradient text-white border-0 hover:opacity-90 px-8"
              data-ocid="modal-success-close"
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <div className="px-8 pt-8 pb-4">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-[#F7F7FB]">
                  Request a Demo
                </DialogTitle>
                <p className="text-[#A1A1AA] text-sm mt-1">
                  See how Booking Agent fits your operation. No pressure, no
                  pitch deck.
                </p>
              </DialogHeader>
            </div>
            <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="fullName"
                    className="text-[#F7F7FB] text-sm font-medium"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Alex Rivera"
                    className="bg-white/5 border-white/10 text-[#F7F7FB] placeholder:text-white/30 focus:border-[#7B3FE4] focus:ring-[#7B3FE4]"
                    data-ocid="modal-input-name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-[#F7F7FB] text-sm font-medium"
                  >
                    Work Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="alex@venue.com"
                    className="bg-white/5 border-white/10 text-[#F7F7FB] placeholder:text-white/30 focus:border-[#7B3FE4] focus:ring-[#7B3FE4]"
                    data-ocid="modal-input-email"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="company"
                  className="text-[#F7F7FB] text-sm font-medium"
                >
                  Company Name *
                </Label>
                <Input
                  id="company"
                  required
                  value={formData.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  placeholder="Your venue, agency, or company"
                  className="bg-white/5 border-white/10 text-[#F7F7FB] placeholder:text-white/30 focus:border-[#7B3FE4] focus:ring-[#7B3FE4]"
                  data-ocid="modal-input-company"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#F7F7FB] text-sm font-medium">
                  Your Role *
                </Label>
                <Select
                  value={formData.role}
                  onValueChange={(val) => handleChange("role", val)}
                  required
                >
                  <SelectTrigger
                    className="bg-white/5 border-white/10 text-[#F7F7FB] focus:border-[#7B3FE4] focus:ring-[#7B3FE4]"
                    data-ocid="modal-select-role"
                  >
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0B0F14] border-white/10 text-[#F7F7FB]">
                    <SelectItem value="venue-operator">
                      Venue Operator
                    </SelectItem>
                    <SelectItem value="talent-buyer">Talent Buyer</SelectItem>
                    <SelectItem value="promoter">Promoter</SelectItem>
                    <SelectItem value="agent">Agent</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="message"
                  className="text-[#F7F7FB] text-sm font-medium"
                >
                  What are you looking for?{" "}
                  <span className="text-[#A1A1AA] font-normal">(optional)</span>
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell us about your operation, team size, or what you're trying to solve..."
                  rows={3}
                  className="bg-white/5 border-white/10 text-[#F7F7FB] placeholder:text-white/30 focus:border-[#7B3FE4] focus:ring-[#7B3FE4] resize-none"
                  data-ocid="modal-textarea-message"
                />
              </div>
              <Button
                type="submit"
                disabled={!formData.role}
                className="w-full ba-gradient text-white border-0 hover:opacity-90 transition-opacity py-3 font-semibold text-base disabled:opacity-50"
                data-ocid="modal-submit-btn"
              >
                Request a Demo
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
