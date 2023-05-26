
const mydata = {
    "CongestionNow":{
        "MedianIncome":{
            "Value":256,
            "Margin":"+40",
            "RangeDate":"From Feb 20, 2022 - May 20, 2022"
        }
    },
        "TotalCongestedCost":{
            "Day": {
                "Value":256,
                "Margin":"+40"                
            },
            "Month": {
                "Value":256,
                "Margin":"+40"                
            }
        },
        "Speed":{
            "Value":256,
            "Margin":"+40",
            "Traffic":"Traffic congestion or other road obstacles causing delays."
        },        
        "SpeedTrafficBreakdown":{
            "Inbound": {
                "CurrentAverageInboundSpeed" : {
                    "Value":256,
                },
                "Free Flow Speed":{
                    "Value":256,
                }
                               
            },
            "Outbond": {
              "CurrentAverageInboundSpeed" : {
                    "Value":256,
                },
                "FreeFlowSpeed":{
                    "Value":256,
                }                
                              
            },
            "Combine": {

              "CurrentAverageInboundSpeed" : {
                    "Value":256,
                },
                "FreeFlowSpeed":{
                    "Value":256,
                }                   
                               
            }
        },
        "Volume":{
            "V_CRatio":{
                "Value":256
            }
        },
        "V_CRatioBreakdown":{
            "TotalVolumeVehicle":{
                "Value":256
            },
            "TotalVolumeInbound":{
                "Value":256
            },
            "TotalVolumeOutbond":{
                "Value":256
            },
            "MaximumRoadCapacity":{
                "Value":256
            },
        },
    "TopCongetionNow":[
            { streetName: "Kalideres", perHour: 20000, status: "down" },
            { streetName: "Kalideres", perHour: 20000, status: "up" },
            { streetName: "Kalideres", perHour: 20000, status: "up" },
            { streetName: "Kalideres", perHour: 20000, status: "up" },
            { streetName: "Kalideres", perHour: 20000, status: "down" },
            { streetName: "Kalideres", perHour: 20000, status: "up" },
            { streetName: "Kalideres", perHour: 20000, status: "up" },
            { streetName: "Kalideres", perHour: 20000, status: "up" },
            { streetName: "Kalideres", perHour: 20000, status: "down" },
            { streetName: "Kalideres", perHour: 20000, status: "down" },
  ]
    
}