import { Button } from "@/components/ui/button";
import { PricingTable } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className='min-h-screen bg-stone-50 text-stone-900 flex items-center justify-center'>
      <section className='pt-32 pb-20 px-4'>
        <Button variant="primary" size='xl'>Click me</Button>

        <PricingTable checkoutProps={{
          appearance: {
            elements: {
              drawerRoot: {
                zIndex: 1000,
              }
            }
          }
        }} />
       
      </section>
    </div>
  );
}
