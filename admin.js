const orderGrid = document.getElementById('order-grid');

function fetchOrders() {
    const orders = JSON.parse(localStorage.getItem('atelier_orders') || '[]');

    if (orders.length === 0) {
        orderGrid.innerHTML = `
            <div class="empty-state">
                현재 접수된 주문이 없습니다.<br>
                새로운 주문이 들어오면 이곳에 표시됩니다.
            </div>
        `;
        return;
    }

    // Sort: pending first, then newest
    orders.sort((a, b) => {
        if (a.status === 'pending' && b.status === 'completed') return -1;
        if (a.status === 'completed' && b.status === 'pending') return 1;
        return new Date(b.timestamp) - new Date(a.timestamp);
    });

    orderGrid.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="table-badge">T-${order.table}</div>
                <div class="status ${order.status}">${order.status === 'pending' ? '조리 대기' : '완료'}</div>
            </div>
            
            <div class="item-list">
                ${order.items.map(item => `
                    <div class="item">
                        <span>${item.name}</span>
                        <span class="item-qty">x ${item.quantity}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-footer">
                <div>${new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                ${order.status === 'pending'
            ? `<button class="action-btn" onclick="completeOrder('${order.id}')">완료 처리</button>`
            : `<span>승인완료</span>`
        }
            </div>
        </div>
    `).join('');
}

window.completeOrder = (orderId) => {
    let orders = JSON.parse(localStorage.getItem('atelier_orders') || '[]');
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        orders[index].status = 'completed';
        localStorage.setItem('atelier_orders', JSON.stringify(orders));
        fetchOrders(); // Re-render
    }
};

window.clearOrders = () => {
    if (confirm('모든 주문 데이터를 삭제하시겠습니까?')) {
        localStorage.removeItem('atelier_orders');
        fetchOrders();
    }
};

// Polling every 2 seconds to check for new orders simulated via LocalStorage
setInterval(fetchOrders, 2000);

// Initial fetch
fetchOrders();
