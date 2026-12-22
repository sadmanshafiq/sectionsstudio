package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"
)

type CartItem struct {
	ProductID string `json:"productId"`
	Quantity  int    `json:"quantity"`
}

type CheckoutLine struct {
	Product  Product
	Quantity int
}

type CheckoutResponse struct {
	Provider string `json:"provider"`
	URL      string `json:"url"`
	OrderID  string `json:"orderId"`
}

type PaymentProvider interface {
	CreateCheckout(lines []CheckoutLine, origin string) (CheckoutResponse, error)
}

// MockProvider lets you test the full cart-to-order flow offline with no API keys.
type MockProvider struct{}

func (m MockProvider) CreateCheckout(lines []CheckoutLine, origin string) (CheckoutResponse, error) {
	orderID := fmt.Sprintf("MOCK-%d", time.Now().Unix())
	totalCents := 0
	for _, l := range lines {
		totalCents += l.Product.PriceCents * l.Quantity
	}
	redirect := fmt.Sprintf("%s/checkout/result?status=success&provider=mock&order_id=%s&total=%d",
		strings.TrimRight(origin, "/"), orderID, totalCents)

	return CheckoutResponse{
		Provider: "mock",
		URL:      redirect,
		OrderID:  orderID,
	}, nil
}

// StripeProvider calls Stripe Checkout directly over HTTPS when STRIPE_SECRET_KEY is set.
type StripeProvider struct {
	SecretKey string
}

func (s StripeProvider) CreateCheckout(lines []CheckoutLine, origin string) (CheckoutResponse, error) {
	form := url.Values{}
	form.Set("mode", "payment")
	form.Set("success_url", strings.TrimRight(origin, "/")+"/checkout/result?status=success&provider=stripe&order_id={CHECKOUT_SESSION_ID}")
	form.Set("cancel_url", strings.TrimRight(origin, "/")+"/?checkout=cancelled")

	for i, l := range lines {
		prefix := fmt.Sprintf("line_items[%d]", i)
		form.Set(prefix+"[price_data][currency]", "aud")
		form.Set(prefix+"[price_data][product_data][name]", l.Product.Name)
		form.Set(prefix+"[price_data][unit_amount]", strconv.Itoa(l.Product.PriceCents))
		form.Set(prefix+"[quantity]", strconv.Itoa(l.Quantity))
	}

	req, err := http.NewRequest("POST", "https://api.stripe.com/v1/checkout/sessions", strings.NewReader(form.Encode()))
	if err != nil {
		return CheckoutResponse{}, err
	}
	req.Header.Set("Authorization", "Bearer "+s.SecretKey)
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return CheckoutResponse{}, err
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)
	if resp.StatusCode >= 400 {
		return CheckoutResponse{}, fmt.Errorf("stripe error (%d): %s", resp.StatusCode, string(body))
	}

	var parsed struct {
		ID  string `json:"id"`
		URL string `json:"url"`
	}
	if err := json.Unmarshal(body, &parsed); err != nil {
		return CheckoutResponse{}, err
	}

	return CheckoutResponse{
		Provider: "stripe",
		URL:      parsed.URL,
		OrderID:  parsed.ID,
	}, nil
}

func NewPaymentProvider() PaymentProvider {
	if key := os.Getenv("STRIPE_SECRET_KEY"); key != "" {
		return StripeProvider{SecretKey: key}
	}
	return MockProvider{}
}
