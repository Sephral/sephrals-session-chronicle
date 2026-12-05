/**
 * The "Did you know?" tips of the chronicle window (see tips.mjs). The keys are the features the module counts.
 * @returns {object[]}
 */
export function chronicleTips() {
  return [
    {key: "noteSaved", text: "SSC.Tips.note", player: false, highlight: ".ssc-note-field"},
    {key: "pageManual", text: "SSC.Tips.writeNow", player: false, highlight: "[data-action='writeNow']"},
    {key: "factRemoved", text: "SSC.Tips.removeFact", player: false, highlight: ".ssc-facts [data-action='removeFact']"},
    {key: "previouslyReposted", text: "SSC.Tips.previously", player: false, highlight: "[data-action='previously']"},
    {key: "missedSent", text: "SSC.Tips.missed", player: false},
    {key: "pageOpened", text: "SSC.Tips.openPage", highlight: ".ssc-page"}
  ];
}
