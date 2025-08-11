local reports = {}

RegisterServerEvent('report:submit')
AddEventHandler('report:submit', function(data)
    local src = source
    local name = GetPlayerName(src)
    local report = {
        id = #reports + 1,
        player = name,
        category = data.category,
        subject = data.subject,
        description = data.description,
        urgency = data.urgency,
        time = os.date('%Y-%m-%d %H:%M:%S')
    }
    table.insert(reports, report)
    TriggerClientEvent('report:updatePanel', -1, reports)
    TriggerClientEvent('SendNUIMessage', src, {type = 'reportSubmitted'})
    sendToDiscord(report)
end)

RegisterServerEvent('report:requestOpenPanel')
AddEventHandler('report:requestOpenPanel', function()
    local src = source
    if isAdmin(src) then
        TriggerClientEvent('report:openPanel', src, reports)
    end
end)

function isAdmin(src)
    for _, group in ipairs(Config.AdminGroups) do
        if IsPlayerAceAllowed(src, group) then
            return true
        end
    end
    return false
end

function sendToDiscord(report)
    local webhook = Config.DiscordWebhook
    if webhook == '' then return end
    local embed = {
        {
            title = 'New Report',
            color = report.urgency == 'High' and 16711680 or (report.urgency == 'Medium' and 16776960 or 65280),
            fields = {
                {name = 'Player', value = report.player, inline = true},
                {name = 'Category', value = report.category, inline = true},
                {name = 'Urgency', value = report.urgency, inline = true},
                {name = 'Subject', value = report.subject, inline = false},
                {name = 'Description', value = report.description, inline = false},
                {name = 'Time', value = report.time, inline = true}
            }
        }
    }
    PerformHttpRequest(webhook, function() end, 'POST', json.encode({embeds = embed}), {['Content-Type'] = 'application/json'})
end
