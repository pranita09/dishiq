'use client'

import React, { useState } from 'react'
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from './ui/dialog'


const PricingModal = ({children, subscriptionTier = "free"}) => {
const [isOpen, setIsOpen] = useState(false);

const canOpen = subscriptionTier === "free";

  return (
    <Dialog open={isOpen} onOpenChange={ canOpen ? setIsOpen : undefined}>
        <DialogTrigger>{children}</DialogTrigger>
        <DialogContent>
            <DialogTitle />  
        </DialogContent>
  </Dialog>
);
};

export default PricingModal;