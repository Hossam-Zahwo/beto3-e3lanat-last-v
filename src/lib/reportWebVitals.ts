const reportWebVitals = () => {
  if (!("performance" in window)) return

  const observer = new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === "largest-contentful-paint") {
        console.log("LCP:", entry.startTime, "ms")
      }
      if (entry.entryType === "first-input-delay") {
        const anyEntry: any = entry
        if (typeof anyEntry.processingStart === "number") {
          console.log("FID:", anyEntry.processingStart - anyEntry.startTime, "ms")
        }
      }
    }
  })

  // "first-input-delay" is not a valid PerformanceObserver entryType.
  // Use "first-input" to approximate FID for modern browsers.
  observer.observe({ entryTypes: ["largest-contentful-paint", "first-input"] })
}

export default reportWebVitals
