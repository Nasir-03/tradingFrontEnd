export const calculateProfit = (items)=> {
    if (items && items?.item.buyPrice && items?.item.sellPrice){
       return items.item.sellPrice - items.item.buyPrice
    }
    return "-"
}