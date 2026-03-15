import { Injectable } from '@angular/core';

// Declare Razorpay globally so TypeScript knows about it
declare var Razorpay: any;

@Injectable({
    providedIn: 'root'
})
export class RazorpayService {
    constructor() { }

    /**
     * Initialize and open Razorpay Checkout
     * @param options The Razorpay options object
     */
    openCheckout(options: any): void {
        if (typeof Razorpay === 'undefined') {
            console.error('Razorpay SDK not loaded. Make sure the script is added to index.html');
            return;
        }

        const rzp = new Razorpay(options);

        // Handle failures gracefully
        rzp.on('payment.failed', function (response: any) {
            console.error('Payment Failed', response.error);
            if (options.handlerOnFailure) {
                options.handlerOnFailure(response.error);
            } else {
                alert('Payment failed. ' + response.error.description);
            }
        });

        rzp.open();
    }
}
