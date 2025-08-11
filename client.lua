local isPanelOpen = false
local isReportOpen = false

RegisterCommand('report', function()
    SetNuiFocus(true, true)
    SendNUIMessage({type = 'openReport'})
    isReportOpen = true
end)

RegisterCommand('reportpanel', function()
    TriggerServerEvent('report:requestOpenPanel')
end)

RegisterNetEvent('report:openPanel')
AddEventHandler('report:openPanel', function(reports)
    SetNuiFocus(true, true)
    SendNUIMessage({type = 'openPanel', reports = reports})
    isPanelOpen = true
end)

RegisterNetEvent('report:updatePanel')
AddEventHandler('report:updatePanel', function(reports)
    SendNUIMessage({type = 'updatePanel', reports = reports})
end)

RegisterNUICallback('submitReport', function(data, cb)
    TriggerServerEvent('report:submit', data)
    SetNuiFocus(false, false)
    SendNUIMessage({type = 'closeUI'})
    isReportOpen = false
    cb('ok')
end)

RegisterNUICallback('closeUI', function(_, cb)
    SetNuiFocus(false, false)
    SendNUIMessage({type = 'closeUI'})
    isPanelOpen = false
    isReportOpen = false
    cb('ok')
end)

Citizen.CreateThread(function()
    while true do
        Citizen.Wait(0)
        if (isPanelOpen or isReportOpen) and IsControlJustReleased(0, 322) then -- ESC
            SetNuiFocus(false, false)
            SendNUIMessage({type = 'closeUI'})
            isPanelOpen = false
            isReportOpen = false
        end
    end
end)
