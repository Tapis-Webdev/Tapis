import React, { useState } from 'react';
import './PolicyFooter.css';  // Import the CSS file

const PolicyFooter = () => {
  const [showRefundPolicy, setShowRefundPolicy] = useState(false);
  const [showShippingPolicy, setShowShippingPolicy] = useState(false);
  const [showTermsOfService, setShowTermsOfService] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);

  const closeModal = () => {
    setShowRefundPolicy(false);
    setShowShippingPolicy(false);
    setShowTermsOfService(false);
    setShowContactInfo(false);
  };

  return (
    <div>
      <footer className="policyfooter">
        <ul className="list">
          <li>
            <href onClick={() => setShowRefundPolicy(true)} className="link">
              Return & Exchange Policy
            </href>
          </li>
          <li>
            <href onClick={() => setShowShippingPolicy(true)} className="link">
              Privacy Policy
            </href>
          </li>
          <li>
            <href onClick={() => setShowTermsOfService(true)} className="link">
              Terms of Service
            </href>
          </li>
          <li>
            <href onClick={() => setShowContactInfo(true)} className="link">
              Contact Us
            </href>
          </li>
        </ul>
      </footer>

      {/* Modals */}
      {showRefundPolicy && (
        <div className="policy-modal">
          <div className="policy-modal-content">
            <h3>Return & Exchange Policy</h3>
            <hr></hr> 
            <div className="modal-content1"> 
            <p>Kindly submit your return via email: tapisph444@gmail.com.</p>

<p>Subject: Return & Exchange (Order No.)<br></br>  
Reason for Return:</p>

<p><strong>Return and Exchange Policy</strong></p>

<p>If you are not 100% happy with your order, you are welcome to request a return and exchange or store credit note under these terms:</p>

<p>- Returns must be requested within 10 days of the date of delivery.<br></br> 
- The item(s) must be in as-new condition, free from marks and damage. Do not remove hygiene labels or swing tags.<br></br>  
- The item was purchased at full price or at a promotional discount less than 50%.<br></br> 
- Sale items with a discount of 50% or more are marked FINAL SALE and are not eligible for returns.<br></br> 
- Return shipping is at the expense of the customer.<br></br> 
- Tapis will not be responsible for any items lost or stolen in return postage.</p>

<p><strong>Faulty Items</strong></p>

<p>In the instance that you receive an item that is faulty or wrongly described, you may elect to request a return and exchange or store credit.</p>

<p><strong>Can sale items be returned?</strong></p>

<p>Sale items at discounts less than 50% can be returned. Any sale item discounted at 50% or greater cannot be returned. It will be marked FINAL SALE.</p>
            <button onClick={closeModal} className="policy-close-button">Close</button>
          </div>
        </div>
      </div>
      )}
      {showShippingPolicy && (
        <div className="policy-modal">
          <div className="policy-modal-content">
            <h3>Privacy Policy</h3>
            <hr></hr> 
            <div className="modal-content1"> 
<p>Tapis is totally committed to protecting the privacy of our site visitors and customers. We fully appreciate the importance of having our own privacy protected on the Internet and we respect your right to that same privacy.</p>

<p>We will not disclose information about our customers to third parties except where it is part of providing a service to you - e.g. arranging for a product to be sent to you, carrying out credit and other security checks and for the purposes of customer research and profiling. We will only otherwise disclose your information where we have your express permission to do so.</p>

<p><strong>YOUR CONSENT</strong></p>

<p>We will not sell your name, address, e-mail address, telephone number, payment information, or personal information to any third party (excluding partners from whom you may have linked to our site) without your permission.</p>

<p><strong>COMMUNICATION & MARKETING</strong></p>

<p>If you have made a purchase from us we may contact you with essential service messages to keep you updated on the status of your order. We may also pass limited contact details to logistics partners in order to facilitate delivery.</p>

<p>In addition to these essential service messages, we may occasionally update you on our latest products, news and special offers via e-mail, post & telephone.</p>

<p>If you do not wish to continue to receive marketing from us you can simply click 'Unsubscribe' within the email communications, or alternatively get in touch with the team direct via tapisph444@gmail.com requesting the removal of your email address.</p>

            <button onClick={closeModal} className="policy-close-button">Close</button>
          </div>
        </div>
        </div>
      )}
      {showTermsOfService && (
        <div className="policy-modal">
          <div className="policy-modal-content">
            <h3>Terms of Service</h3>
            <hr></hr> 
            <div className="modal-content1"> 
            <p>The following terms and conditions apply to all visitors and users of the TAPIS website (including all associated domains and subdomains, but not limited to tapisph444.com). By using this website you will be bound by all of the subsequent rules and regulations.</p>
<p>In the event that a violation of these terms and conditions occur, The Brand Tapis reserves the right to seek all remedies available by law and in equity.</p>
<p>Unless otherwise stated, the TAPIS website (herein after referred to as the “website”) and all of its contents (including without limitation all text, photographs, images, video and audio) are exclusive property of The Brand Tapis (herein after referred to as “TAPIS” or “we”) and are protected by copyright, trademark, and other laws.</p>

<p>1. ACCESS AND USE OF THE WEBSITE</p>
<p>1.1 You must only use the website in accordance with these Terms and Conditions and any applicable law.</p>
<p>1.2 You must not (or attempt to):</p>
<p>(i) interfere (or attempt to interfere) or disrupt (or attempt to disrupt) the website or the servers or networks that host the website;<br></br></p>
<p>(ii) use (or attempt to use) data mining, robots, screen scraping or similar data gathering and extraction tools on the website; or<br></br></p>
<p>(iii) interfere (or attempt to interfere) with security-related or other features of the website.</p>

<p>1.3 You must not link to our website or any part of our website in a way that damages or takes advantage of our reputation, including but not limited to<br></br></p>
<p>(i) in a way to suggest or imply that you have any kind of association and affiliation with us, or approval and endorsement from us when there is none; or<br></br></p>
<p>(ii) in a way that is illegal or unfair.</p>

<p>2. INFORMATION ON THIS WEBSITE</p>
<p>2.1 The website and the content on the website are subject to copyright, trademarks and other intellectual property rights. These rights are owned by or licensed to TAPIS.</p>
<p>2.2 You must not reproduce, transmit, communicate, adapt, distribute, sell, modify or publish or otherwise use any of the material on the website, including but not limited to its software or HTML code, scripts, text, artwork, photography, audio and video excerpts, except as permitted by statute or with TAPIS' prior written consent.</p>
<p>2.3 Due to photographic and screen limitations associated with the representation of products, some products may differ to a small extent in visual appearance (for example in colour) from the way they appear on the website. In addition, where it is suitable to do so, some depictions of products are created or chosen by us for promotional purposes, and may not be an exact representation of the products received.</p>

<p>3. ORDERING</p>
<p>3.1 When making an order, you must follow the instructions on the website as to how to make your order and for making changes to your order before you submit it.</p>
<p>3.2 Once you select a product that you wish to order, irrespective of any previous price you have seen or heard, you will then be shown or told (on the website) the price you must pay including duties, taxes and any other charges which are all in the same currency as your purchase.</p>
<p>3.3 You must pay for the order in full at the time of ordering by one of the payment methods we provide on the website. You can make your payment through any of these methods:</p>
<p>BDO<br></br></p>
<p>BPI<br></br></p>
<p>GCash</p>

<p>3.4 If you discover that you have made a mistake with your order after you have submitted it to the website, please contact us as soon as possible via tapisph444@gmail.com. However, we cannot guarantee that we will be able to amend your order in accordance with your instructions.</p>
<p>3.5 When you place an order, you will receive an order confirmation via email, from TAPIS. This email will only be an acknowledgement and will not constitute acceptance of your order. A contract between us for the purchase of the goods will not be formed until you receive a shipment confirmation via email, from TAPIS. We are not obliged to supply the product to you, until we have accepted your order, indicated by the shipping confirmation email. We may in our discretion refuse to accept an order from you for any reason, including but not limited to:</p>
<p>(i) unavailability of stock or we may offer you an alternative product (in which case we may require you to resubmit your order);<br></br></p>
<p>(ii) we suspect that you might sell our products to other consumers.</p>

<p>3.6 Until the time when we accept your order, we reserve the right to refuse to process your order and you have the right to cancel your order. We will notify you if we are unable to fulfil your order via email. If we - or you - cancel your order before it has been accepted, we will promptly refund any payment already made by you to your original payment method. This refund may take up to 3-10 business days to be reflected in your account.</p>

<p>4. DELIVERY</p>
<p>4.1 We aim to deliver products to you at the place of delivery requested by you within the time indicated by us at the time of your order, but we cannot guarantee any firm delivery dates.</p>
<p>4.2 We will try to let you know if we expect to be unable to meet our estimated delivery date, but, to the extent permitted by law, we will not be liable to you for any losses, liabilities, costs, damages, charges or expenses arising out of late delivery.</p>
<p>4.3 In some cases, you may grant us an 'Authority to Leave' when placing your order. If you do, you understand and agree that this 'Authority to Leave' gives us and/or our couriers permission to leave the order in question unattended by the front door – or, where applicable, at the reception or concierge's desk, or as per your instructions – of the delivery address without obtaining a signature confirming delivery at the delivery location. In these circumstances, you understand and agree that by granting us 'Authority to Leave', we and our couriers are released of all responsibility and liability for the orders delivered and left unattended, and that this responsibility and liability transfer to you on delivery.</p>
<p>4.4 You must ensure that you are able to take delivery of the product without undue delay and at any time reasonably specified by us. If you are not, the couriers may leave a card giving you instructions on either re-delivery or collection from the carrier. If delivery or collection is delayed through your unreasonable refusal to accept delivery or if you do not (within two weeks of our first attempt to deliver the product to you) accept delivery or collect the product from the carrier, then we may (without affecting any other right or remedy available to us) do either or both of the following:</p>
<p>(i) charge you for our reasonable storage fee and other costs reasonably incurred by us; or<br></br></p>
<p>(ii) no longer make the product available for delivery or collection and notify you that we are cancelling the applicable contract, in which case we will refund to you or your debit card company as applicable any money paid to us, less our reasonable administration charges (including for attempting to deliver and then returning the product, and any storage fees as provided for above).</p>

<p>4.5 Please note that it might not be possible for us to deliver to some locations. If this is the case, we will inform you using the contact details that you provide to us when you make Your order and arrange for cancellation of the order or delivery to an alternative delivery address.</p>
<p>4.6 Unless otherwise specified by you, all risk in the product shall pass to you upon delivery. If delivery is delayed, risk shall pass at the date when delivery would have occurred. From the time when risk passes to you, we will not be liable for loss or destruction of the product.</p>
<p>4.7 You must take care when opening the product so as not to damage it, particularly when using any sharp instruments.</p>

<p>5. CANCELLATION</p>
<p>5.1 We may terminate a contract if the product is not available for any reason. We will notify you if this is the case via the contact details that you provided to us when you made your order and return any payment that you have made. We will usually refund any money received from you using the same method originally used by you to pay for the product.</p>
<p>5.2 If you wish to cancel your order, please contact our team via tapisph444@gmail.com or the relevant contact page via the website, citing your order number. No cancellation fees will apply before the order has been processed. Once an order has been processed it cannot be cancelled and the item(s) must instead be returned to us in accordance with the Returns Policy.</p>
<p><>6. CUSTOMS, IMPORT DUTIES & TAXES</></p>
<p>6.1 As Your order may be shipped from Parañaque City, Philippines you may be charged Customs, Import Duties and Taxes based on your government's policies. These charges will be calculated at check-out, based on your delivery address and added to the cost of your order. We are not able to offer a refund for returned goods, which are returned because the customer wishes to avoid paying any customs duties imposed. Each place has its own rules for determining whether Customs, Import Duty and Tax charges will apply. TAPIS is not responsible for any delays caused by destination customs clearance processes.</p>

<p><>7. FAULTY PRODUCT RETURNS</></p>
<p>7.1 We aim to provide you with products of the highest standard and quality. If you have received a product with a defect, please contact us via tapisph444@gmail.com or the relevant contact page via the website, as soon as possible, so we can guide you through the returns process and help resolve the problem as swiftly as possible. In order to assist the return process, you may be required to send us images of the damage, defect or fault for preliminary assessment.</p>

<p>7.2 If the product is confirmed to have a defect, we will replace the product. If the product is found not to have a defect or deemed out of warranty, we will ship the product back to you.</p>

<p>7.3 It does not constitute a defect, if in our reasonable opinion, if the product has, following the sale to you, become of unacceptable quality due to fair wear and tear – such as creasing during transit – misuse, failure to use in accordance with manufacturers’ instructions, using it in an abnormal way or failure to take reasonable care.</p>

<p><>8. CHANGE OF MIND RETURNS</></p>
<p>8.1 In addition to your rights in relation to faulty products in clause 7, you can return any product: <br></br>
(i) within 14 days of receipt and <br></br>
(ii) unworn and unused with the original tags and hygienic seal attached; and <br></br>
(iv) in the original packaging, which must be in the original condition, (not including tissue paper or, which will need to be returned with the product to help protect the product in transit, but does not need to be in its original condition).</p>

<p>Please note our swimwear products are all sealed for hygiene reasons and as such can only be returned under change of Mind return policy (clause 8) if the seal is intact. Occasionally, some products may be excluded from the change of Mind return policy.</p>

<p>8.2 To ensure the returns are assessed and processed swiftly, you must follow the instructions set out within our Returns Policy.</p>

<p>8.3 Upon receiving and inspection of your return, we will contact you regarding next steps via the email supplied to us when you placed your order. Once determined that the return is in compliance with clause 8.1, we will, at your request: <br></br>
(i) refund the price of the product to the payment method used to place your order or <br></br>
(ii) reinstate the price of the product to your store credit or gift card balance in the event these were used as payment methods for placing your order, either in full or partial.</p>

<p>8.4 We will not be able to refund any delivery, duties, taxes or fees that you have paid at purchase to have the product shipped to you. If the return, in our reasonable opinion, is not in compliance with clause 8.1, we will contact you to ship the product back to you.</p>

<p>8.5 You will be responsible for the cost of returning your goods.TAPIS holds no responsibility for the cost of the goods being returned, nor in the event the goods are lost or damaged. The customer takes full responsibility for ensuring the goods are returned to TAPIS in the required state as per clause 8.1.</p>

<p>8.6 Nothing in this clause is intended to exclude any rights in clause 6 or any of your statutory rights as a consumer under Philippine Consumer Law.</p>

<p><>9. DISCLAIMER AND LIABILITY</></p>
<p>9.1 This clause prevails over all other clauses, and, to the extent permitted by law, states our entire liability, and your sole and exclusive remedies, for: <br></br>
(i) the performance, non-performance, purported performance or delay in performance of these Terms and Conditions or a Contract or the website (or any part of it or them); or <br></br>
(ii) otherwise in relation to these Terms and Conditions or the entering into or performance of these Terms and Conditions.</p>

<p>9.2 Nothing in these Terms and Conditions excludes or limits your statutory rights as a consumer or our Liability for: <br></br>
(i) fraud; <br></br>
(ii) death or personal injury caused by our breach of duty; <br></br>
(iii) any breach of the obligations implied by law; or <br></br>
(iv) any other liability which cannot be excluded or limited by applicable law.</p>

<p>9.3 In performing any obligation under these Terms and Conditions, our only duty is to exercise reasonable care and skill.</p>

<p><>10. INDEMNITY</></p>
<p>You indemnify and hold us and our related entities, affiliates, and our and their respective officers, agents, and employees, harmless from and against any and all claims, demands, proceedings, losses and damages (actual, special and consequential) of every kind and nature, known and unknown, including reasonable legal fees, made by any third party due to or arising out of your breach of these Terms and Conditions or your breach of any law or the rights of a third party.</p>

<p><>11. MEDIATION AND DISPUTE RESOLUTION</></p>
<p>In the event of any dispute under these Terms and Conditions the parties agree to negotiate in good faith to resolve the dispute. Any dispute or difference whatsoever arising out of or in connection with these Terms and Conditions which cannot be resolved by the parties shall be submitted to mediation in accordance with, and subject to, Department of Trade and Industry Philippines.</p>

<p><>12. GENERAL</></p>
<p>12.1 Entire agreement: These Terms and Conditions contain all the terms agreed between the parties regarding its subject matter and supersedes and excludes any prior agreement, understanding or arrangement between the parties, whether oral or in writing. No representation, undertaking or promise shall be taken to have been given or be implied from anything said or written in negotiations between the parties prior to these Terms and Conditions except as expressly stated in these Terms and Conditions. However, the service and products are provided to you under our operating rules, policies, and procedures as published from time to time on the Website.</p>

<p>12.2 Assignment: You may not assign or delegate or otherwise deal with all or any of your rights or obligations under these Terms and Conditions. We shall have the right to assign or otherwise delegate all or any of our rights or obligations under these Terms and Conditions to any person.</p>

<p>12.3 Force majeure: We shall not be liable for any breach of our obligations under these Terms and Conditions where we are hindered or prevented from carrying out our obligations by any cause outside our reasonable control, including by lightning, fire, flood, extremely severe weather, strike, lock-out, labour dispute, act of God, war, riot, civil commotion, malicious damage, failure of any telecommunications or computer system, compliance with any law, accident (or by any damage caused by any of such events).</p>

<p>12.4 No waiver: No waiver by us of any default of yours under these Terms and Conditions shall operate or be construed as a waiver by us of any future defaults, whether of a like or different character. No granting of time or other forbearance or indulgence by us to you shall in any way release, discharge or otherwise affect your liability under these Terms and Conditions.</p>

<p>12.5 Notices: Unless otherwise stated within these Terms and Conditions, notices to be given to either party shall be in writing and shall be delivered by electronic mail at the email address you supplied to us.</p>

<p>12.6 Third party rights: All provisions of these Terms and Conditions apply equally to and are for the benefit of TAPIS, its (or their) affiliates and its (or their) third party content providers and licensors and each shall have the right to assert and enforce such provisions directly or on its own behalf (save that these Terms and Conditions may be varied or rescinded without the consent of those parties).</p>

<p>12.7 Survival: The provisions of clauses that either are expressed to survive it's expiry or termination or from their nature or context it is contemplated that they are to survive such.</p>

<p>12.8 Severability: If any provision of these Terms and Conditions is held to be unlawful, invalid or unenforceable, that provision shall be deemed severed and where capable the validity and enforceability of the remaining provisions of these Terms and Conditions shall not be affected.</p>

<p>12.9 Governing law: These Terms and Conditions (and all non-contractual relationships between you and TAPIS) shall be governed by and construed in accordance with the law of Parañaque City and both parties hereby submit to the jurisdiction of the courts of Parañaque City.</p>

<p>12.10 Change of the Terms and Conditions: we reserve the right to amend these Terms and Conditions at any time. All amendments to these Terms and Conditions will be posted online. However, continued use of the website will be deemed to constitute acceptance of the new Terms and Conditions.</p>
            <button onClick={closeModal} className="policy-close-button">Close</button>
          </div>
        </div>
        </div>
      )}
      {showContactInfo && (
        <div className="policy-modal">
          <div className="policy-modal-content">
            <h3>Contact Information</h3>
            <hr></hr> 
            <div className="modal-content1"> 
              <p> Our friendly Customer Care team is available Monday-Friday 9am-5pm  by email on tapisph444@gmail.com. You should expect us to receive a response from us within 12-24 hours.</p>
            </div>
            <button onClick={closeModal} className="policy-close-button">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PolicyFooter;
