import axios from "axios";
import { FETCH_COIN_BY_ID_FAILURE, FETCH_COIN_BY_ID_REQUEST, FETCH_COIN_BY_ID_SUCCESS, FETCH_COIN_LIST_FAILURE, FETCH_COIN_LIST_REQUEST, FETCH_COIN_LIST_SUCCESS, FETCH_MARKET_CHART_FAILURE, FETCH_MARKET_CHART_REQUEST, FETCH_MARKET_CHART_SUCCESS, FETCH_TOP_50_COIN_LIST_FAILURE, FETCH_TOP_50_COIN_LIST_REQUEST, FETCH_TOP_50_COIN_LIST_SUCCESS, SEARCH_COIN_FAILURE, SEARCH_COIN_REQUEST, SEARCH_COIN_SUCCESS } from "./ActionType";
import { baseUrl } from "@/Backend/BackendUrl";

const normalizeCoin = (node) => ({
  id: node.CoinInfo.Name,
  symbol: node.CoinInfo.Name,
  name: node.CoinInfo.FullName,
  image: `https://www.cryptocompare.com${node.CoinInfo.ImageUrl}`,
  currentPrice: node.RAW.USD.PRICE,
  marketCap: node.RAW.USD.MKTCAP,
  marketCapRank: node.RAW.USD.MKTCAP ? node.RAW.USD.MKTCAP / 100000000000 : null,
  totalVolume: node.RAW.USD.VOLUME24HOUR,
  marketCapChange24h: node.RAW.USD.MKTCAPCHANGE24HOUR ?? 0,
  marketCapChangePercentage24h: node.RAW.USD.MKTCAPPCTCHANGE24HOUR ?? 0,
  priceChange24h: node.RAW.USD.CHANGE24HOUR,
  priceChangePercentage24h: node.RAW.USD.CHANGEPCT24HOUR,
});

export const getCoinList = (page) => async (dispatch) => {
  dispatch({ type: FETCH_COIN_LIST_REQUEST });

  try {
    const response = await axios.get(`${baseUrl}/coins/coinList?page=${page}`);

    console.log("coinlist. ",response.data)
    // save in redux
    dispatch({ type: FETCH_COIN_LIST_SUCCESS, payload: response.data });
   
  } catch (err) {
    dispatch({
      type: FETCH_COIN_LIST_FAILURE,
      payload: err.response?.data?.message || err.message,
    });
  }
};

// export const getTop50CoinList = () => async (dispatch) => {
//   dispatch({ type: FETCH_TOP_50_COIN_LIST_REQUEST });

//   try {
//     const res = await axios.get("https://min-api.cryptocompare.com/data/top/mktcapfull?limit=50&tsym=USD");

//     const normalized = res.data.Data.map(normalizeCoin);

//     console.log("from action.js top50 ",normalized)

//     dispatch({
//       type: FETCH_TOP_50_COIN_LIST_SUCCESS,
//       payload: normalized,
//     });

//   } catch (err) {
//     dispatch({
//       type: FETCH_TOP_50_COIN_LIST_FAILURE,
//       payload: err.message,
//     });
//   }
// };

export const getTop50CoinList = () => async (dispatch) => {
  dispatch({ type: FETCH_TOP_50_COIN_LIST_REQUEST });

  try {
    const res = await axios.get(`${baseUrl}/coins/top50`);

    const normalized = res.data.Data.map(normalizeCoin);

    dispatch({
      type: FETCH_TOP_50_COIN_LIST_SUCCESS,
      payload: normalized,
    });
  } catch (err) {
    dispatch({
      type: FETCH_TOP_50_COIN_LIST_FAILURE,
      payload: err.message,
    });
  }
};


   export const fetchMarketChart = ({ coinId, days, jwt }) => async (dispatch) => {
  dispatch({ type: FETCH_MARKET_CHART_REQUEST });

  try {
    const response = await axios.get(
      `${baseUrl}/coins/${coinId}/chart?days=${days}`,
      {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      }
    );
console.log("RAW chart response =>", response.data);

const raw = response.data.Data.Data;   // <-- Correct data array

const formatted = raw.map(point => ({
  x: point.time * 1000,
  y: point.close   // or point.high/low/open depending what you want
}));


console.log("FORMATTED chart data =>", formatted);


dispatch({
  type: FETCH_MARKET_CHART_SUCCESS,
  payload: formatted
});


  } catch (err) {
    dispatch({
      type: FETCH_MARKET_CHART_FAILURE,
      payload: err.response?.data?.message || err.message,
    });
  }
};


export const fetchCoinById = ({id}) => async (dispatch) => {
  dispatch({ type: FETCH_COIN_BY_ID_REQUEST });

  try {

    const response = await axios.get(`${baseUrl}/coins/details/${id}`);

    console.log("coin by id . ",response.data)
    // save in redux
    dispatch({ type: FETCH_COIN_BY_ID_SUCCESS, payload: response.data });

  } catch (err) {
    dispatch({
      type: FETCH_COIN_BY_ID_FAILURE,
      payload: err.response?.data?.message || err.message,
    });
  }
};




export const searchCoin = (keyword) => async (dispatch) => {
   dispatch({type: SEARCH_COIN_REQUEST})
         
   try{
      const response = await axios.get(`${baseUrl}/coins/search?q=${keyword}`);

    // save in redux
    dispatch({ type: SEARCH_COIN_SUCCESS, payload: response.data });
   }catch(err) {
    dispatch({
        type:SEARCH_COIN_FAILURE,
        payload:err.response?.data?.message || err.message,
    });
   }
}